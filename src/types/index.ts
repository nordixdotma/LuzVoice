export interface Recording {
  id: string;
  uri: string;
  title: string;
  duration: number; // in milliseconds
  date: string; // ISO string
}

export interface Schedule {
  id: string;
  title: string;
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  repeatEveryday: boolean;
}

export type RootTabParamList = {
  Home: undefined;
  Record: undefined;
  Schedule: undefined;
};
