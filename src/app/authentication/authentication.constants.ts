export interface LevelOption {
  serviceId: string;
  serviceDescription: string;
  serviceLevel: string;
}

export const LEVEL_OPTIONS: LevelOption[] = [
  {
    serviceId: 'L0',
    serviceDescription: 'Service Description Level 0',
    serviceLevel: 'Level 0'
  },
  {
    serviceId: 'L1',
    serviceDescription: 'Service Description Level 1',
    serviceLevel: 'Level 1'
  },
  {
    serviceId: 'L2',
    serviceDescription: 'Service Description Level 2',
    serviceLevel: 'Level 2'
  }
];
