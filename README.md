# Plan Simulator Game

A city planning and management simulation game built with Next.js and React.

## Features

- **City Building**: Place residential, commercial, industrial, park, and road buildings
- **Resource Management**: Manage money, population, happiness, and pollution
- **Building Upgrades**: Upgrade existing buildings to increase their effectiveness
- **Real-time Simulation**: Watch your city grow and evolve over time
- **Responsive Design**: Play on desktop, tablet, or mobile devices

## How to Play

1. **Select Buildings**: Choose a building type from the sidebar
2. **Place Buildings**: Click on empty grid cells to place buildings
3. **Upgrade Buildings**: Click on existing buildings to upgrade them (costs money)
4. **Manage Resources**: Balance population, happiness, and pollution
5. **Earn Money**: Population generates income over time

## Building Types

- **Residential** (Green): Houses people, generates population
- **Commercial** (Blue): Provides happiness and some pollution
- **Industrial** (Orange): Generates pollution but may be necessary for growth
- **Parks** (Light Green): Increases happiness and reduces pollution
- **Roads** (Gray): Provides small happiness bonus

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment

The game is configured for static export and can be deployed to Vercel:

```bash
vercel deploy --prod
```

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- CSS3 with modern features
- Responsive design principles