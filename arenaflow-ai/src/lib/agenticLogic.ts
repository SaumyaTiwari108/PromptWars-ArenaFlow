// src/lib/agenticLogic.ts

export type CongestionData = {
  gate: string;
  level: number;
  status: 'Clear' | 'Busy' | 'Congested';
};

export const getLiveCongestion = (): CongestionData[] => {
  const gates = ['Gate A', 'Gate B', 'Gate C'];
  return gates.map((gate) => {
    const level = Math.floor(Math.random() * 100);
    let status: CongestionData['status'] = 'Clear';
    if (level > 75) status = 'Congested';
    else if (level > 40) status = 'Busy';

    return { gate, level, status };
  });
};

export const getSmartRoute = (congestion: CongestionData[]): { recommendedGate: string; timeSaved: number; insight: string } => {
  const sorted = [...congestion].sort((a, b) => a.level - b.level);
  const best = sorted[0];
  const worst = sorted[sorted.length - 1];
  
  const gateA = congestion.find(g => g.gate === 'Gate A');
  const gateB = congestion.find(g => g.gate === 'Gate B');

  // Fake mock calculations for time saved based on differences in volume
  const timeSaved = Math.max(2, Math.floor((worst.level - best.level) * 0.3));

  let insight = `Rerouting to ${best.gate} bypassing high volume at ${worst.gate}. Flow rate is optimal.`;

  // Specific dynamic intelligence logic for Gate A vs Gate B
  if (gateA && gateB && gateA.level > gateB.level) {
    if (best.gate === 'Gate B') {
      insight = `ALERT: Gate A traffic has exceeded Gate B. Immediate reroute to Gate B recommended to maintain flow.`;
    } else {
      insight = `Gate A is currently more crowded than Gate B. However, ${best.gate} remains the most optimal path available.`;
    }
  } else if (gateA && gateB && gateB.level > gateA.level && best.gate === 'Gate A') {
    insight = `Gate B volume is surging. Processing reroutes to Gate A to distribute the load evenly.`;
  }

  return {
    recommendedGate: best.gate,
    timeSaved,
    insight
  };
};

export const analyzeIncident = async (type: string, location: string, onToken: (token: string) => void): Promise<void> => {
  let promptResponse = '';
  
  if (type === 'Medical Emergency') {
    promptResponse = `[INITIATING RESPONSE PROTOCOL]\n\n1. Dispatch EMT Med-Unit 4 to ${location} immediately.\n2. Alert nearest stewards to clear primary and secondary evacuation paths.\n3. Reroute all incoming fan traffic away from ${location}.`;
  } else if (type === 'Unauthorized Entry') {
    promptResponse = `[INITIATING RESPONSE PROTOCOL]\n\n1. Dispatch Event Security Alpha Team to ${location}.\n2. Lock down perimeter access and scan immediate grid.\n3. Update fan dashboard to hold position securely.`;
  } else {
    promptResponse = `[INITIATING RESPONSE PROTOCOL]\n\n1. Divert all inbound fan traffic away from ${location}.\n2. Open overflow turnstiles 3 & 4 to relieve immediate pressure.\n3. Deploy dynamic signage to guide fans to the clearest gate.`;
  }

  // Simulating the agent "Typing" response out token by token
  const tokens = promptResponse.split(/(\s+)/); // Split strictly keeping spaces
  for (const t of tokens) {
    if (!t) continue;
    onToken(t);
    // Introduce random delay between words for realistic AI "thinking" feel
    await new Promise((resolve) => setTimeout(resolve, 20 + Math.random() * 80));
  }
};
