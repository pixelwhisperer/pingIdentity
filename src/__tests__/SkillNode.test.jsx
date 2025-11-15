import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ReactFlowProvider } from '@xyflow/react';
import SkillNode from '../components/SkillNode';

// Wrapper component to provide React Flow context
const Wrapper = ({ children }) => (
  <ReactFlowProvider>{children}</ReactFlowProvider>
);

describe('SkillNode', () => {
  const mockData = {
    label: 'JavaScript Basics',
    description: 'Learn the fundamentals of JavaScript',
    cost: 100,
    level: 1,
    unlocked: false,
  };

  it('should render skill name', () => {
    render(<SkillNode data={mockData} isConnectable={true} />, {
      wrapper: Wrapper,
    });
    expect(screen.getByText('JavaScript Basics')).toBeInTheDocument();
  });

  it('should render skill description', () => {
    render(<SkillNode data={mockData} isConnectable={true} />, {
      wrapper: Wrapper,
    });
    expect(
      screen.getByText('Learn the fundamentals of JavaScript')
    ).toBeInTheDocument();
  });

  it('should render skill level', () => {
    render(<SkillNode data={mockData} isConnectable={true} />, {
      wrapper: Wrapper,
    });
    expect(screen.getByText('Lv. 1')).toBeInTheDocument();
  });

  it('should render skill cost', () => {
    render(<SkillNode data={mockData} isConnectable={true} />, {
      wrapper: Wrapper,
    });
    expect(screen.getByText('Cost: 100')).toBeInTheDocument();
  });

  it('should show locked status for locked node', () => {
    render(<SkillNode data={mockData} isConnectable={true} />, {
      wrapper: Wrapper,
    });
    expect(screen.getByText('🔒 Locked')).toBeInTheDocument();
  });

  it('should show unlocked status for unlocked node', () => {
    const unlockedData = { ...mockData, unlocked: true };
    render(<SkillNode data={unlockedData} isConnectable={true} />, {
      wrapper: Wrapper,
    });
    expect(screen.getByText('✓ Unlocked')).toBeInTheDocument();
  });

  it('should apply locked class for locked node', () => {
    const { container } = render(
      <SkillNode data={mockData} isConnectable={true} />,
      { wrapper: Wrapper }
    );
    const node = container.querySelector('.skill-node');
    expect(node).toHaveClass('locked');
  });

  it('should apply unlocked class for unlocked node', () => {
    const unlockedData = { ...mockData, unlocked: true };
    const { container } = render(
      <SkillNode data={unlockedData} isConnectable={true} />,
      { wrapper: Wrapper }
    );
    const node = container.querySelector('.skill-node');
    expect(node).toHaveClass('unlocked');
  });
});
