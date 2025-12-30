
export const calculateMiningRate = (totalUsers: number): number => {
  if (totalUsers <= 100) return 100000;
  if (totalUsers <= 1000) return 10000;
  if (totalUsers <= 100000) return 1000;
  if (totalUsers <= 500000) return 500;
  if (totalUsers <= 1000000) return 250;
  return 100;
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  }).format(num);
};

export const formatInt = (num: number): string => {
  return new Intl.NumberFormat('en-US').format(Math.floor(num));
};
