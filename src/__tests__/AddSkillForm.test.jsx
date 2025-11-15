import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AddSkillForm from '../components/AddSkillForm';

describe('AddSkillForm', () => {
  it('should render form fields', () => {
    render(<AddSkillForm onAddSkill={() => {}} />);

    expect(screen.getByLabelText(/skill name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cost/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/level/i)).toBeInTheDocument();
  });

  it('should call onAddSkill with form data when submitted', async () => {
    const user = userEvent.setup();
    const onAddSkill = vi.fn();

    render(<AddSkillForm onAddSkill={onAddSkill} />);

    const nameInput = screen.getByLabelText(/skill name/i);
    const descriptionInput = screen.getByLabelText(/description/i);
    const costInput = screen.getByLabelText(/cost/i);
    const levelInput = screen.getByLabelText(/level/i);
    const submitButton = screen.getByRole('button', { name: /add skill/i });

    await user.type(nameInput, 'React Basics');
    await user.type(descriptionInput, 'Learn React fundamentals');
    await user.clear(costInput);
    await user.type(costInput, '50');
    await user.clear(levelInput);
    await user.type(levelInput, '2');

    await user.click(submitButton);

    expect(onAddSkill).toHaveBeenCalledWith({
      name: 'React Basics',
      description: 'Learn React fundamentals',
      cost: 50,
      level: 2,
    });
  });

  it('should reset form after submission', async () => {
    const user = userEvent.setup();
    const onAddSkill = vi.fn();

    render(<AddSkillForm onAddSkill={onAddSkill} />);

    const nameInput = screen.getByLabelText(/skill name/i);
    const submitButton = screen.getByRole('button', { name: /add skill/i });

    await user.type(nameInput, 'Test Skill');
    await user.click(submitButton);

    expect(nameInput.value).toBe('');
  });

  it('should not submit when name is empty', async () => {
    const user = userEvent.setup();
    const onAddSkill = vi.fn();

    // Mock window.alert
    const alertMock = vi.spyOn(window, 'alert').mockImplementation(() => {});

    render(<AddSkillForm onAddSkill={onAddSkill} />);

    const submitButton = screen.getByRole('button', { name: /add skill/i });
    await user.click(submitButton);

    expect(onAddSkill).not.toHaveBeenCalled();

    alertMock.mockRestore();
  });
});
