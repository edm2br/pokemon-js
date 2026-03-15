export const DEBUG_MODE = false;
export const PAINT_MODE = false;

export const BLOCK_PIXEL_WIDTH = 16;
export const BLOCK_PIXEL_HEIGHT = 16;
export const MOVE_SPEED = 250 / (DEBUG_MODE ? 2 : 1); // How fast we actually walk
export const WALK_SPEED = 150 / (DEBUG_MODE ? 2 : 1); // How fast the walk animation plays
export const CRITICAL_HIT_PERCENTAGE = 0.1;
export const CRITICAL_HIT_MULTIPLIER = 2;
export const TRAINER_VISION = 5; // How far trainers can see
export const MENU_MAX_HEIGHT = 9;
export const MAX_PARTY_SIZE = 6;
export const MAX_MOVES_PER_POKEMON = 4;
export const RUN_BASE_PROBABILITY = 0.5; // Base chance to flee from wild encounters
export const STAB_MULTIPLIER = 1.5; // Same-type attack bonus
