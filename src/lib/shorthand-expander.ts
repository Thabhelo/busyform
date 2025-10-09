import { ShorthandExpansion, ExpansionOperation } from './types';

interface DomainRule {
  pattern: RegExp;
  expand: (match: string) => string;
  type: ExpansionOperation['type'];
}

const DEFAULT_RULES: DomainRule[] = [
  {
    pattern: /\btmrw\b/gi,
    expand: () => 'tomorrow',
    type: 'abbreviation',
  },
  {
    pattern: /\btdy\b/gi,
    expand: () => 'today',
    type: 'abbreviation',
  },
  {
    pattern: /\bpls\b/gi,
    expand: () => 'please',
    type: 'abbreviation',
  },
  {
    pattern: /\bthx\b/gi,
    expand: () => 'thanks',
    type: 'abbreviation',
  },
  {
    pattern: /\bconf\s+rm\s+([A-Z])/gi,
    expand: (match) => `Conference Room ${match.slice(-1)}`,
    type: 'abbreviation',
  },
  {
    pattern: /\b(\d{1,2})\s*([ap])m?\b/gi,
    expand: (match) => {
      const parts = match.match(/(\d{1,2})\s*([ap])m?/i);
      if (parts) {
        const hour = parts[1];
        const period = parts[2].toLowerCase() === 'a' ? 'AM' : 'PM';
        return `${hour}:00 ${period}`;
      }
      return match;
    },
    type: 'time',
  },
  {
    pattern: /\b(\d{1,2})\/(\d{1,2})(\/(\d{2,4}))?\b/g,
    expand: (match) => {
      const parts = match.split('/');
      const month = parts[0].padStart(2, '0');
      const day = parts[1].padStart(2, '0');
      const year = parts[2] ? (parts[2].length === 2 ? `20${parts[2]}` : parts[2]) : new Date().getFullYear();
      return `${month}/${day}/${year}`;
    },
    type: 'date',
  },
  {
    pattern: /\b([a-z0-9._%+-]+)@([a-z0-9.-]+\.[a-z]{2,})\b/gi,
    expand: (match) => match.toLowerCase(),
    type: 'entity',
  },
  {
    pattern: /\$(\d+)k\b/gi,
    expand: (match) => {
      const num = match.match(/\d+/)?.[0];
      return `$${num},000`;
    },
    type: 'abbreviation',
  },
];

const MEETING_RULES: DomainRule[] = [
  {
    pattern: /\b(mon|tue|wed|thu|fri|sat|sun)\b/gi,
    expand: (match) => {
      const days: { [key: string]: string } = {
        mon: 'Monday',
        tue: 'Tuesday',
        wed: 'Wednesday',
        thu: 'Thursday',
        fri: 'Friday',
        sat: 'Saturday',
        sun: 'Sunday',
      };
      return days[match.toLowerCase()] || match;
    },
    type: 'date',
  },
  {
    pattern: /\bnxt\s+(week|mon|tue|wed|thu|fri)\b/gi,
    expand: (match) => match.replace(/nxt/gi, 'next'),
    type: 'abbreviation',
  },
];

const MEDICAL_RULES: DomainRule[] = [
  {
    pattern: /\bbp\b/gi,
    expand: () => 'blood pressure',
    type: 'abbreviation',
  },
  {
    pattern: /\bmg\b/gi,
    expand: () => 'milligrams',
    type: 'abbreviation',
  },
  {
    pattern: /\brx\b/gi,
    expand: () => 'prescription',
    type: 'abbreviation',
  },
];

export class ShorthandExpander {
  private rules: DomainRule[];

  constructor(domain?: 'default' | 'meeting' | 'medical' | 'custom', customRules?: DomainRule[]) {
    this.rules = [...DEFAULT_RULES];

    if (domain === 'meeting') {
      this.rules.push(...MEETING_RULES);
    } else if (domain === 'medical') {
      this.rules.push(...MEDICAL_RULES);
    } else if (domain === 'custom' && customRules) {
      this.rules.push(...customRules);
    }
  }

  expand(input: string): ShorthandExpansion {
    let expanded = input;
    const operations: ExpansionOperation[] = [];
    let totalConfidence = 0;
    let operationCount = 0;

    for (const rule of this.rules) {
      const matches = [...input.matchAll(rule.pattern)];

      for (const match of matches) {
        const original = match[0];
        const replacement = rule.expand(original);

        if (original !== replacement) {
          expanded = expanded.replace(original, replacement);
          operations.push({
            type: rule.type,
            from: original,
            to: replacement,
            confidence: 0.95,
          });
          totalConfidence += 0.95;
          operationCount++;
        }
      }
    }

    const avgConfidence = operationCount > 0 ? totalConfidence / operationCount : 1.0;

    return {
      original: input,
      expanded,
      confidence: avgConfidence,
      operations,
    };
  }

  addCustomRule(rule: DomainRule) {
    this.rules.push(rule);
  }
}
