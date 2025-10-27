
export class DailyPointsCalculator {
  private static pointsCache: Map<number, number> = new Map();

  private static getSeasonDay(): number {
    const now = new Date();
    const year = now.getFullYear();
    
    const seasons = [
      { name: 'spring', start: new Date(year, 2, 20) }, 
      { name: 'summer', start: new Date(year, 5, 21) }, 
      { name: 'autumn', start: new Date(year, 8, 22) }, 
      { name: 'winter', start: new Date(year, 11, 21) } 
    ];


    let currentSeason = seasons[3];
    for (let i = 0; i < seasons.length; i++) {
      if (now >= seasons[i].start) {
        currentSeason = seasons[i];
      } else {
        break;
      }
    }


    const timeDiff = now.getTime() - currentSeason.start.getTime();
    const daysDiff = Math.floor(timeDiff / (1000 * 3600 * 24)) + 1;
    
    return Math.max(1, daysDiff);
  }

  private static calculatePointsForDay(n: number): number {
    if (this.pointsCache.has(n)) {
      return this.pointsCache.get(n)!;
    }

    let points: number;
    
    if (n === 1) {
      points = 2;
    } else if (n === 2) {
      points = 3;
    } else {
      const prevDay = this.calculatePointsForDay(n - 1);
      const prevPrevDay = this.calculatePointsForDay(n - 2);
      points = 0.60 * prevDay + 1.00 * prevPrevDay;
    }
    points = Math.round(points);

    this.pointsCache.set(n, points);
    
    return points;
  }

  public static getTodaysPoints(): number {
    const seasonDay = this.getSeasonDay();
    return this.calculatePointsForDay(seasonDay);
  }

  public static formatPoints(points: number): string {
    if (points >= 1000) {
      const kPoints = Math.round(points / 1000);
      return `${kPoints}K`;
    }
    return points.toString();
  }

  public static getFormattedTodaysPoints(): string {
    const points = this.getTodaysPoints();
    return this.formatPoints(points);
  }
}
