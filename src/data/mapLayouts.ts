import type { MapName } from '../types/esports';

export interface MapZoneRect {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'site' | 'lane' | 'spawn' | 'choke';
  siteLetter?: 'A' | 'B' | 'C';
}

export interface MapWallSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface MapLayout {
  map: MapName;
  subtitle: string;
  zones: MapZoneRect[];
  connectors: Array<{ x1: number; y1: number; x2: number; y2: number; label?: string }>;
  teleporters?: Array<{ x: number; y: number; label: string }>;
}

export const MAP_LAYOUTS: Record<MapName, MapLayout> = {
  Ascent: {
    map: 'Ascent',
    subtitle: '2-Site Mid-Control Fortress · Venice, Italy',
    zones: [
      { label: 'DEFENDER SPAWN', x: 390, y: 50, w: 220, h: 75, kind: 'spawn' },
      { label: 'A SITE', x: 95, y: 170, w: 215, h: 215, kind: 'site', siteLetter: 'A' },
      { label: 'A HEAVEN', x: 245, y: 115, w: 105, h: 55, kind: 'choke' },
      { label: 'A TREE', x: 335, y: 265, w: 80, h: 90, kind: 'choke' },
      { label: 'A MAIN', x: 125, y: 470, w: 115, h: 220, kind: 'lane' },
      { label: 'A LOBBY', x: 155, y: 715, w: 145, h: 105, kind: 'lane' },
      { label: 'MID CATWALK', x: 430, y: 235, w: 135, h: 170, kind: 'lane' },
      { label: 'MID COURTYARD', x: 415, y: 425, w: 165, h: 190, kind: 'choke' },
      { label: 'MID MARKET', x: 595, y: 300, w: 95, h: 135, kind: 'choke' },
      { label: 'MID BOTTOM', x: 440, y: 635, w: 120, h: 135, kind: 'lane' },
      { label: 'B SITE', x: 705, y: 175, w: 195, h: 230, kind: 'site', siteLetter: 'B' },
      { label: 'B BOAT HOUSE', x: 775, y: 110, w: 115, h: 55, kind: 'choke' },
      { label: 'B LANE', x: 675, y: 420, w: 95, h: 120, kind: 'choke' },
      { label: 'B MAIN', x: 705, y: 555, w: 130, h: 175, kind: 'lane' },
      { label: 'B LOBBY', x: 675, y: 745, w: 145, h: 90, kind: 'lane' },
      { label: 'ATTACKER SPAWN', x: 375, y: 865, w: 250, h: 80, kind: 'spawn' },
    ],
    connectors: [
      { x1: 390, y1: 90, x2: 295, y2: 115 },
      { x1: 610, y1: 90, x2: 775, y2: 125 },
      { x1: 310, y1: 295, x2: 335, y2: 295 },
      { x1: 415, y1: 305, x2: 430, y2: 305 },
      { x1: 580, y1: 370, x2: 595, y2: 370 },
      { x1: 690, y1: 345, x2: 705, y2: 345 },
      { x1: 185, y1: 385, x2: 185, y2: 470 },
      { x1: 185, y1: 690, x2: 185, y2: 715 },
      { x1: 300, y1: 775, x2: 440, y2: 720 },
      { x1: 560, y1: 720, x2: 675, y2: 775 },
      { x1: 765, y1: 405, x2: 765, y2: 555 },
      { x1: 500, y1: 770, x2: 500, y2: 865 },
    ],
  },
  Haven: {
    map: 'Haven',
    subtitle: '3-Site Macro Rotation Arena · Thimphu, Bhutan',
    zones: [
      { label: 'DEFENDER SPAWN', x: 395, y: 50, w: 210, h: 75, kind: 'spawn' },
      { label: 'A SITE', x: 85, y: 175, w: 185, h: 195, kind: 'site', siteLetter: 'A' },
      { label: 'A HEAVEN', x: 205, y: 115, w: 105, h: 55, kind: 'choke' },
      { label: 'A SHORT', x: 235, y: 405, w: 95, h: 215, kind: 'lane' },
      { label: 'A LONG', x: 85, y: 425, w: 95, h: 315, kind: 'lane' },
      { label: 'A LOBBY', x: 135, y: 760, w: 160, h: 85, kind: 'lane' },
      { label: 'B SITE', x: 415, y: 255, w: 170, h: 170, kind: 'site', siteLetter: 'B' },
      { label: 'MID WINDOW', x: 445, y: 445, w: 110, h: 120, kind: 'choke' },
      { label: 'MID COURTYARD', x: 410, y: 585, w: 180, h: 165, kind: 'lane' },
      { label: 'GARAGE', x: 615, y: 310, w: 95, h: 175, kind: 'choke' },
      { label: 'C SITE', x: 735, y: 175, w: 180, h: 195, kind: 'site', siteLetter: 'C' },
      { label: 'C LONG', x: 785, y: 410, w: 105, h: 325, kind: 'lane' },
      { label: 'C LOBBY', x: 705, y: 755, w: 155, h: 85, kind: 'lane' },
      { label: 'ATTACKER SPAWN', x: 365, y: 865, w: 270, h: 80, kind: 'spawn' },
    ],
    connectors: [
      { x1: 395, y1: 95, x2: 310, y2: 140 },
      { x1: 605, y1: 95, x2: 735, y2: 195 },
      { x1: 500, y1: 125, x2: 500, y2: 255 },
      { x1: 270, y1: 290, x2: 415, y2: 320 },
      { x1: 585, y1: 350, x2: 615, y2: 350 },
      { x1: 710, y1: 340, x2: 735, y2: 340 },
      { x1: 135, y1: 370, x2: 135, y2: 425 },
      { x1: 230, y1: 370, x2: 265, y2: 405 },
      { x1: 295, y1: 790, x2: 410, y2: 700 },
      { x1: 590, y1: 700, x2: 705, y2: 790 },
      { x1: 500, y1: 750, x2: 500, y2: 865 },
    ],
  },
  Bind: {
    map: 'Bind',
    subtitle: 'No-Mid One-Way Teleporter Map · Rabat, Morocco',
    zones: [
      { label: 'DEFENDER SPAWN', x: 390, y: 55, w: 220, h: 75, kind: 'spawn' },
      { label: 'A SITE', x: 115, y: 175, w: 215, h: 210, kind: 'site', siteLetter: 'A' },
      { label: 'A HEAVEN', x: 265, y: 115, w: 105, h: 55, kind: 'choke' },
      { label: 'A LAMPS', x: 105, y: 315, w: 80, h: 120, kind: 'choke' },
      { label: 'A SHORT', x: 250, y: 440, w: 125, h: 220, kind: 'lane' },
      { label: 'A SHOWERS', x: 95, y: 475, w: 95, h: 225, kind: 'lane' },
      { label: 'A LOBBY', x: 165, y: 725, w: 170, h: 90, kind: 'lane' },
      { label: 'B ELBOW', x: 585, y: 145, w: 95, h: 125, kind: 'choke' },
      { label: 'B SITE', x: 695, y: 175, w: 205, h: 225, kind: 'site', siteLetter: 'B' },
      { label: 'B HOOKAH', x: 605, y: 430, w: 120, h: 135, kind: 'choke' },
      { label: 'B LONG', x: 785, y: 435, w: 105, h: 295, kind: 'lane' },
      { label: 'B FOUNTAIN', x: 635, y: 685, w: 145, h: 125, kind: 'lane' },
      { label: 'ATTACKER SPAWN', x: 365, y: 865, w: 270, h: 80, kind: 'spawn' },
    ],
    connectors: [
      { x1: 390, y1: 95, x2: 330, y2: 140 },
      { x1: 610, y1: 95, x2: 650, y2: 145 },
      { x1: 145, y1: 385, x2: 145, y2: 475 },
      { x1: 295, y1: 385, x2: 295, y2: 440 },
      { x1: 335, y1: 775, x2: 430, y2: 865 },
      { x1: 635, y1: 775, x2: 560, y2: 865 },
      { x1: 665, y1: 400, x2: 665, y2: 430 },
      { x1: 835, y1: 400, x2: 835, y2: 435 },
      { x1: 725, y1: 565, x2: 725, y2: 685 },
    ],
    teleporters: [
      { x: 395, y: 505, label: 'TP A→B' },
      { x: 585, y: 345, label: 'TP B→A' },
    ],
  },
};
