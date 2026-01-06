import { useEffect, useRef } from 'react';
import { TILE_POSITIONS } from '../utils/boardLayout';
import { SPECIAL_TILE_EMOJIS } from '../utils/tileTypes';

function BoardCanvas({ players, currentPlayer, onTileClick }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    
    // Set canvas size
    const width = 1920;
    const height = 1920;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw each tile
    TILE_POSITIONS.forEach((tile, index) => {
      const playersOnTile = players.filter(p => p.position === index);
      const isSpecial = tile.special;
      const isCurrentPlayerTile = currentPlayer?.position === index;

      // Draw circle - much larger
      ctx.beginPath();
      ctx.arc(tile.x, tile.y, 40, 0, 2 * Math.PI);
      
      // Style based on tile type
      if (isCurrentPlayerTile) {
        ctx.fillStyle = '#dbeafe';
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 5;
      } else if (isSpecial) {
        ctx.fillStyle = '#fef3c7';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
      } else {
        ctx.fillStyle = '#f3f4f6';
        ctx.strokeStyle = '#9ca3af';
        ctx.lineWidth = 3;
      }
      
      ctx.fill();
      ctx.stroke();

      // Draw special tile emoji, text, or number - larger fonts
      if (isSpecial) {
        if (tile.special === 'start') {
          ctx.font = 'bold 24px Arial';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#059669';
          ctx.fillText('START', tile.x, tile.y - 50);
        } else if (tile.special === 'logo') {
          ctx.font = 'bold 24px Arial';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#7c3aed';
          ctx.fillText('LOGO', tile.x, tile.y - 50);
        } else if (tile.special === 'go_forward') {
          ctx.font = 'bold 28px Arial';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#000';
          ctx.fillText('+2', tile.x, tile.y - 50);
          ctx.font = '36px Arial';
          ctx.fillText(SPECIAL_TILE_EMOJIS[tile.special] || '', tile.x, tile.y);
        } else if (tile.special === 'go_back') {
          ctx.font = 'bold 28px Arial';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#000';
          ctx.fillText('-1', tile.x, tile.y - 50);
          ctx.font = '36px Arial';
          ctx.fillText(SPECIAL_TILE_EMOJIS[tile.special] || '', tile.x, tile.y);
        } else {
          ctx.font = '36px Arial';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#000';
          ctx.fillText(SPECIAL_TILE_EMOJIS[tile.special] || '', tile.x, tile.y);
        }
      } else {
        ctx.font = 'bold 20px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#6b7280';
        ctx.fillText((index + 1).toString(), tile.x, tile.y);
      }

      // Draw player tokens as colored circles with numbers - larger
      if (playersOnTile.length > 0) {
        const tokenSize = playersOnTile.length > 1 ? 24 : 32;
        const spacing = 20;
        playersOnTile.forEach((player, idx) => {
          const angle = (idx * 2 * Math.PI) / playersOnTile.length;
          const offsetX = Math.cos(angle) * spacing;
          const offsetY = Math.sin(angle) * spacing;
          
          // Draw token circle
          ctx.beginPath();
          ctx.arc(tile.x + offsetX, tile.y + offsetY, tokenSize / 2, 0, 2 * Math.PI);
          ctx.fillStyle = player.color;
          ctx.fill();
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 4;
          ctx.stroke();
          
          // Draw player number
          ctx.font = 'bold 18px Arial';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#fff';
          ctx.fillText((player.id + 1).toString(), tile.x + offsetX, tile.y + offsetY);
        });
      }
    });

    // Draw connections between tiles (optional - visual path) - thicker lines
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 8]);
    for (let i = 0; i < TILE_POSITIONS.length - 1; i++) {
      const current = TILE_POSITIONS[i];
      const next = TILE_POSITIONS[i + 1];
      ctx.beginPath();
      ctx.moveTo(current.x, current.y);
      ctx.lineTo(next.x, next.y);
      ctx.stroke();
    }
    // Connect last to first
    const last = TILE_POSITIONS[TILE_POSITIONS.length - 1];
    const first = TILE_POSITIONS[0];
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(first.x, first.y);
    ctx.stroke();
    ctx.setLineDash([]);

  }, [players, currentPlayer]);

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const scaleX = (canvas.width / dpr) / rect.width;
    const scaleY = (canvas.height / dpr) / rect.height;
    
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    // Find clicked tile - larger click area
    TILE_POSITIONS.forEach((tile, index) => {
      const distance = Math.sqrt(Math.pow(x - tile.x, 2) + Math.pow(y - tile.y, 2));
      if (distance <= 50) {
        onTileClick && onTileClick(index);
      }
    });
  };

  return (
    <div className="relative w-full flex justify-center items-center overflow-auto bg-gray-50 rounded-lg p-4">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="border border-gray-300 rounded-lg shadow-lg cursor-pointer"
        style={{ 
          maxWidth: '100%', 
          height: 'auto',
          width: '100%',
          maxHeight: '90vh'
        }}
      />
    </div>
  );
}

export default BoardCanvas;

