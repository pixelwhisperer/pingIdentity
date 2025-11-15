import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import './SkillNode.css';

/**
 * Custom node component for skill tree
 * Displays skill information and unlock status
 */
const SkillNode = ({ data, isConnectable, selected }) => {
  const { label, description, cost, level, unlocked } = data;

  return (
    <div
      className={`skill-node ${unlocked ? 'unlocked' : 'locked'} ${
        selected ? 'selected' : ''
      }`}
    >
      <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
        className="handle"
      />

      <div className="skill-header">
        <div className="skill-title">{label}</div>
        <div className="skill-level">Lv. {level}</div>
      </div>

      {description && <div className="skill-description">{description}</div>}

      <div className="skill-footer">
        <div className="skill-cost">Cost: {cost}</div>
        <div
          className={`skill-status ${unlocked ? 'status-unlocked' : 'status-locked'}`}
        >
          {unlocked ? '✓ Unlocked' : '🔒 Locked'}
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        isConnectable={isConnectable}
        className="handle"
      />
    </div>
  );
};

export default memo(SkillNode);
