export interface Token {
  id: number;
  payload: string;
  done: boolean;
  createdAt: string;
  museum: string;
}

export interface Quest {
  status: boolean;
  coordinates: {
    x: number;
    y: number;
  };
  reward: {
    name: string;
    imageDescription: string;
    rewardDescription: string[];
    image: string;
  };
}

export interface WhoIsItQuest extends Quest {
  clues: {
    clueOrder: number;
    clueText: string;
  }[];
}

export interface CommonPointsQuest extends Quest {
  rounds: {
    comparedElement: {
      image: string;
      title: string;
      imageDescription: string;
    };
    proposals: {
      text: string;
      isRightAnswer: boolean;
    }[];
  }[];
}

export interface LostElementsQuest extends Quest {
  environmentImages: {
    type: number;
    image: string;
    imageDescription: string;
  }[];
  elementImages: {
    type: number;
    image: string;
    imageDescription: string;
  }[];
}

export interface Floor {
  name: string;
  number: number;
  image: string;
  quests: {
    quiEstCe?: WhoIsItQuest[];
    pointsCommuns?: CommonPointsQuest[];
    lesAnimauxPerdus?: LostElementsQuest[];
  };
}

export interface Dialogue {
  rank: number;
  actionLabel: string;
  mascotExpression: string;
  content: string;
}

export interface Museum {
  id: number;
  name: string;
  numberQuests: number;
  floors: Floor[];
  images: Record<string, string>;
  typeDialogues: Record<string, Dialogue[]>;
  tokens: Token[];
}

export interface LoginResponse {
  token: string;
}