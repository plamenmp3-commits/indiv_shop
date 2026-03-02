export const DESIGNS = [
  { id: 'cyberpunk', name: 'Киберпанк', filter: 'saturate(200%) hue-rotate(45deg) contrast(120%)' },
  { id: 'retro', name: 'Ретро', filter: 'sepia(50%) contrast(120%) saturate(150%) hue-rotate(-15deg)' },
  { id: 'watercolor', name: 'Акварель', filter: 'contrast(90%) saturate(150%) sepia(20%)' },
  { id: 'bw', name: 'Чёрно-белый', filter: 'grayscale(100%) contrast(120%)' },
  { id: 'neon', name: 'Неон', filter: 'saturate(300%) contrast(150%) drop-shadow(0 0 5px rgba(0,255,255,0.5))' },
];

export const getDesignFilter = (id?: string) => {
  const design = DESIGNS.find(d => d.id === id);
  return design ? design.filter : 'none';
};

export const getDesignName = (id?: string) => {
  const design = DESIGNS.find(d => d.id === id);
  return design ? design.name : '';
};
