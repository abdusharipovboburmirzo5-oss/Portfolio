import { profile, type ProfileData } from '@/data/profile';
import { projects, type Project } from '@/data/projects';

const STORAGE_KEY = 'portfolio-data';

type PortfolioData = {
  profile: ProfileData;
  projects: Project[];
};

export function loadPortfolioData(): PortfolioData | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw) as PortfolioData;
  } catch (error) {
    console.error('Failed to load portfolio data', error);
    return null;
  }
}

export function savePortfolioData(data: PortfolioData) {
  if (typeof window === 'undefined') {
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function resetPortfolioData() {
  if (typeof window === 'undefined') {
    return;
  }

  localStorage.removeItem(STORAGE_KEY);
}

export function getInitialPortfolioData(): PortfolioData {
  return {
    profile,
    projects,
  };
}
