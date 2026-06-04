// ====================================
// BASE GAME CLASS
// ====================================

class BaseGame {
  constructor(title) {
    this.title = title;
    this.minMaxPlayers = { min: 1, max: 1 };
    this.age = 0;
    this.rating = [];
    this.genre = [];
  }

  // Get full information about the game
  getFullInfo() {
    return {
      title: this.title,
      minMaxPlayers: this.minMaxPlayers,
      age: this.age,
      averageRating: this.countRating(),
      genres: this.genre,
      totalRatings: this.rating.length,
      allRatings: this.rating
    };
  }

  // Set user rating for the game
  setMyRating(rating) {
    if (typeof rating === 'number' && rating >= 0 && rating <= 10) {
      this.rating.push(rating);
      return true;
    }
    console.warn('Rating must be a number between 0 and 10');
    return false;
  }

  // Fill all game data
  fillDate(minPlayers, maxPlayers, minAge, genres = []) {
    this.minMaxPlayers = { min: minPlayers, max: maxPlayers };
    this.age = minAge;
    this.genre = [...genres];
    return this;
  }

  // Add a genre to the game
  addGenre(genreName) {
    if (typeof genreName === 'string' && !this.genre.includes(genreName)) {
      this.genre.push(genreName);
      return true;
    }
    return false;
  }

  // Count average rating
  countRating() {
    if (this.rating.length === 0) return 0;
    const sum = this.rating.reduce((acc, val) => acc + val, 0);
    return (sum / this.rating.length).toFixed(2);
  }
}

// ====================================
// EXPANSIONS CLASS (extends BaseGame)
// ====================================

class Expansions extends BaseGame {
  constructor(title, baseGameName) {
    super(title);
    this.baseGameName = baseGameName;
    this.content = '';
  }

  // Set the content/difference from base game
  setContent(content) {
    this.content = content;
    return this;
  }

  // Get the base game name
  getBaseGameName() {
    return this.baseGameName;
  }

  // Override getFullInfo to include expansion-specific data
  getFullInfo() {
    const baseInfo = super.getFullInfo();
    return {
      ...baseInfo,
      isExpansion: true,
      baseGameName: this.baseGameName,
      content: this.content
    };
  }
}

// ====================================
// COLLECTION CLASS
// ====================================

class Collection {
  constructor(collectionName) {
    this.collectionName = collectionName;
    this.gameList = [];
  }

  // Add item to collection
  addItem(item) {
    if (item instanceof BaseGame) {
      this.gameList.push(item);
      return true;
    }
    console.warn('Item must be an instance of BaseGame or Expansions');
    return false;
  }

  // Check if item is in collection
  isInCollection(gameTitle) {
    return this.gameList.some(game => game.title === gameTitle);
  }

  // Count total items in collection
  countList() {
    return this.gameList.length;
  }

  // Count base games in collection
  countBaseGames() {
    return this.gameList.filter(game => !(game instanceof Expansions)).length;
  }

  // Count expansions in collection
  countExpansions() {
    return this.gameList.filter(game => game instanceof Expansions).length;
  }

  // Get collection info
  getCollectionInfo() {
    return {
      collectionName: this.collectionName,
      totalGames: this.countList(),
      baseGames: this.countBaseGames(),
      expansions: this.countExpansions(),
      games: this.gameList.map(game => ({
        title: game.title,
        type: game instanceof Expansions ? 'Expansion' : 'Base Game',
        isExpansion: game instanceof Expansions
      }))
    };
  }
}

// Export classes for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { BaseGame, Expansions, Collection };
}