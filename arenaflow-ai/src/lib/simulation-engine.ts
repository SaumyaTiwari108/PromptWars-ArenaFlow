import { CongestionData } from './agenticLogic';

export class SimulationEngine {
  private state: CongestionData[];

  constructor() {
    this.state = [
      { gate: 'Gate A', level: 50, status: 'Busy' },
      { gate: 'Gate B', level: 55, status: 'Busy' },
      { gate: 'Gate C', level: 30, status: 'Clear' }
    ];
  }

  public tick(): CongestionData[] {
    this.state = this.state.map((gate) => {
      // Random fluctuation between -5 and +5
      const fluctuation = Math.floor(Math.random() * 11) - 5;
      let newLevel = gate.level + fluctuation;

      // Clamp values between 5% and 95%
      if (newLevel < 5) newLevel = 5;
      if (newLevel > 95) newLevel = 95;

      let status: CongestionData['status'] = 'Clear';
      if (newLevel > 75) status = 'Congested';
      else if (newLevel > 45) status = 'Busy';

      return { ...gate, level: newLevel, status };
    });

    return [...this.state];
  }

  public getState(): CongestionData[] {
    return [...this.state];
  }
}

// Export singleton instance
export const simulationEngine = new SimulationEngine();
