import React, { useEffect, useRef, useState } from 'react';
import { Stage, Layer, Image as KonvaImage, Transformer } from 'react-konva';
import useImage from 'use-image';
import Konva from 'konva';
import { PrintConfig } from '../types';

interface CanvasEditorProps {
  print: PrintConfig | null;
  onPrintChange: (print: PrintConfig) => void;
  width: number;
  height: number;
}

const applyDesignFilter = (imageNode: any, designStyle?: string) => {
  if (!imageNode) return;
  
  // Reset filters
  imageNode.filters([]);
  imageNode.clearCache();
  
  if (!designStyle) return;

  // Apply specific filters based on design style
  switch (designStyle) {
    case 'cyberpunk':
      imageNode.filters([Konva.Filters.HSL, Konva.Filters.Contrast]);
      imageNode.hue(45);
      imageNode.saturation(2);
      imageNode.contrast(20);
      break;
    case 'retro':
      imageNode.filters([Konva.Filters.Sepia, Konva.Filters.Contrast]);
      imageNode.contrast(20);
      break;
    case 'watercolor':
      imageNode.filters([Konva.Filters.Sepia, Konva.Filters.HSL]);
      imageNode.saturation(1.5);
      break;
    case 'bw':
      imageNode.filters([Konva.Filters.Grayscale, Konva.Filters.Contrast]);
      imageNode.contrast(20);
      break;
    case 'neon':
      imageNode.filters([Konva.Filters.HSL, Konva.Filters.Contrast]);
      imageNode.saturation(3);
      imageNode.contrast(50);
      break;
    default:
      break;
  }
  
  imageNode.cache();
};

const PrintImage = ({
  print,
  isSelected,
  onSelect,
  onChange,
}: {
  print: PrintConfig;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (newAttrs: PrintConfig) => void;
}) => {
  const [image] = useImage(print.url, 'anonymous');
  const shapeRef = useRef<any>(null);
  const trRef = useRef<any>(null);

  useEffect(() => {
    if (shapeRef.current && image) {
      applyDesignFilter(shapeRef.current, print.designStyle);
    }
  }, [image, print.designStyle]);

  useEffect(() => {
    if (isSelected && trRef.current && shapeRef.current) {
      trRef.current.nodes([shapeRef.current]);
      trRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  if (!image) return null;

  return (
    <React.Fragment>
      <KonvaImage
        onClick={onSelect}
        onTap={onSelect}
        ref={shapeRef}
        image={image}
        x={print.x}
        y={print.y}
        width={print.width}
        height={print.height}
        rotation={print.rotation}
        draggable
        onDragEnd={(e) => {
          onChange({
            ...print,
            x: e.target.x(),
            y: e.target.y(),
          });
        }}
        onTransformEnd={(e) => {
          const node = shapeRef.current;
          const scaleX = node.scaleX();
          const scaleY = node.scaleY();

          // Reset scale to 1 and update width/height
          node.scaleX(1);
          node.scaleY(1);

          onChange({
            ...print,
            x: node.x(),
            y: node.y(),
            width: Math.max(5, node.width() * scaleX),
            height: Math.max(5, node.height() * scaleY),
            rotation: node.rotation(),
          });
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          boundBoxFunc={(oldBox, newBox) => {
            // Limit minimum size
            if (newBox.width < 20 || newBox.height < 20) {
              return oldBox;
            }
            return newBox;
          }}
        />
      )}
    </React.Fragment>
  );
};

export const CanvasEditor: React.FC<CanvasEditorProps> = ({
  print,
  onPrintChange,
  width,
  height,
}) => {
  const [selected, setSelected] = useState(false);

  const checkDeselect = (e: any) => {
    const clickedOnEmpty = e.target === e.target.getStage();
    if (clickedOnEmpty) {
      setSelected(false);
    }
  };

  return (
    <div className="absolute inset-0 z-10 touch-none">
      <Stage
        width={width}
        height={height}
        onMouseDown={checkDeselect}
        onTouchStart={checkDeselect}
      >
        <Layer>
          {print && (
            <PrintImage
              print={print}
              isSelected={selected}
              onSelect={() => setSelected(true)}
              onChange={onPrintChange}
            />
          )}
        </Layer>
      </Stage>
    </div>
  );
};
