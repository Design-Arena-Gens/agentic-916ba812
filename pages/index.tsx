import { useState, useEffect } from 'react'
import Head from 'next/head'

interface Building {
  id: string
  type: 'residential' | 'commercial' | 'industrial' | 'park' | 'road'
  x: number
  y: number
  level: number
}

interface GameState {
  buildings: Building[]
  money: number
  population: number
  happiness: number
  pollution: number
  selectedBuilding: string | null
  score: number
  gameTime: number
}

const GRID_SIZE = 20
const BUILDING_TYPES = {
  residential: { cost: 100, population: 10, happiness: 5, pollution: 0, color: '#4CAF50' },
  commercial: { cost: 150, population: 0, happiness: 3, pollution: 1, color: '#2196F3' },
  industrial: { cost: 200, population: 0, happiness: -2, pollution: 5, color: '#FF9800' },
  park: { cost: 50, population: 0, happiness: 10, pollution: -1, color: '#8BC34A' },
  road: { cost: 20, population: 0, happiness: 1, pollution: 0, color: '#757575' }
}

export default function PlanSimulator() {
  const [gameState, setGameState] = useState<GameState>({
    buildings: [],
    money: 1000,
    population: 0,
    happiness: 50,
    pollution: 0,
    selectedBuilding: null,
    score: 0,
    gameTime: 0
  })

  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setGameState(prev => {
          const newState = { ...prev }
          newState.gameTime += 1
          
          // Calculate population, happiness, and pollution
          let totalPopulation = 0
          let totalHappiness = 0
          let totalPollution = 0
          
          prev.buildings.forEach(building => {
            const buildingType = BUILDING_TYPES[building.type]
            totalPopulation += buildingType.population * building.level
            totalHappiness += buildingType.happiness * building.level
            totalPollution += buildingType.pollution * building.level
          })
          
          newState.population = totalPopulation
          newState.happiness = Math.max(0, Math.min(100, 50 + totalHappiness))
          newState.pollution = Math.max(0, totalPollution)
          
          // Calculate score
          newState.score = newState.population * 10 + newState.happiness * 5 - newState.pollution * 2
          
          // Add money over time
          newState.money += Math.floor(newState.population / 10) + 1
          
          return newState
        })
      }, 1000)
    }
    
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isPlaying])

  const handleGridClick = (x: number, y: number) => {
    if (!gameState.selectedBuilding) return
    
    const buildingType = gameState.selectedBuilding as keyof typeof BUILDING_TYPES
    const cost = BUILDING_TYPES[buildingType].cost
    
    if (gameState.money < cost) return
    
    // Check if position is already occupied
    const existingBuilding = gameState.buildings.find(b => b.x === x && b.y === y)
    if (existingBuilding) return
    
    const newBuilding: Building = {
      id: `${buildingType}-${Date.now()}`,
      type: buildingType,
      x,
      y,
      level: 1
    }
    
    setGameState(prev => ({
      ...prev,
      buildings: [...prev.buildings, newBuilding],
      money: prev.money - cost
    }))
  }

  const handleBuildingClick = (building: Building) => {
    const upgradeCost = BUILDING_TYPES[building.type].cost * building.level
    if (gameState.money >= upgradeCost) {
      setGameState(prev => ({
        ...prev,
        buildings: prev.buildings.map(b => 
          b.id === building.id ? { ...b, level: b.level + 1 } : b
        ),
        money: prev.money - upgradeCost
      }))
    }
  }

  const resetGame = () => {
    setGameState({
      buildings: [],
      money: 1000,
      population: 0,
      happiness: 50,
      pollution: 0,
      selectedBuilding: null,
      score: 0,
      gameTime: 0
    })
    setIsPlaying(false)
  }

  return (
    <>
      <Head>
        <title>Plan Simulator Game</title>
        <meta name="description" content="Build and manage your own city" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className="game-container">
        <div className="header">
          <h1>🏙️ Plan Simulator</h1>
          <div className="controls">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className={`play-button ${isPlaying ? 'paused' : 'playing'}`}
            >
              {isPlaying ? '⏸️ Pause' : '▶️ Play'}
            </button>
            <button onClick={resetGame} className="reset-button">
              🔄 Reset
            </button>
          </div>
        </div>
        
        <div className="game-layout">
          <div className="sidebar">
            <div className="stats">
              <h3>City Stats</h3>
              <div className="stat">
                <span>💰 Money:</span>
                <span>${gameState.money}</span>
              </div>
              <div className="stat">
                <span>👥 Population:</span>
                <span>{gameState.population}</span>
              </div>
              <div className="stat">
                <span>😊 Happiness:</span>
                <span>{gameState.happiness}%</span>
              </div>
              <div className="stat">
                <span>🌫️ Pollution:</span>
                <span>{gameState.pollution}</span>
              </div>
              <div className="stat">
                <span>⭐ Score:</span>
                <span>{gameState.score}</span>
              </div>
              <div className="stat">
                <span>⏰ Time:</span>
                <span>{Math.floor(gameState.gameTime / 60)}:{(gameState.gameTime % 60).toString().padStart(2, '0')}</span>
              </div>
            </div>
            
            <div className="building-selector">
              <h3>Buildings</h3>
              {Object.entries(BUILDING_TYPES).map(([type, config]) => (
                <button
                  key={type}
                  className={`building-button ${gameState.selectedBuilding === type ? 'selected' : ''}`}
                  onClick={() => setGameState(prev => ({ ...prev, selectedBuilding: type }))}
                  disabled={gameState.money < config.cost}
                >
                  <div 
                    className="building-preview" 
                    style={{ backgroundColor: config.color }}
                  ></div>
                  <div className="building-info">
                    <div className="building-name">{type.charAt(0).toUpperCase() + type.slice(1)}</div>
                    <div className="building-cost">${config.cost}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
          
          <div className="game-area">
            <div className="grid">
              {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => {
                const x = i % GRID_SIZE
                const y = Math.floor(i / GRID_SIZE)
                const building = gameState.buildings.find(b => b.x === x && b.y === y)
                
                return (
                  <div
                    key={i}
                    className={`grid-cell ${building ? 'occupied' : ''}`}
                    onClick={() => handleGridClick(x, y)}
                    style={{
                      backgroundColor: building ? BUILDING_TYPES[building.type].color : '#f0f0f0',
                      opacity: building ? 0.7 + (building.level * 0.1) : 1
                    }}
                  >
                    {building && (
                      <div 
                        className="building-level"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleBuildingClick(building)
                        }}
                      >
                        L{building.level}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
        
        <div className="instructions">
          <h3>How to Play</h3>
          <ul>
            <li>Select a building type from the sidebar</li>
            <li>Click on empty grid cells to place buildings</li>
            <li>Click on existing buildings to upgrade them</li>
            <li>Balance population, happiness, and pollution</li>
            <li>Earn money from your population to build more</li>
          </ul>
        </div>
      </div>
    </>
  )
}