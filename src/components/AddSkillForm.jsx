import { useState } from 'react';
import './AddSkillForm.css';

/**
 * Form component for adding new skill nodes
 */
const AddSkillForm = ({ onAddSkill }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    cost: 0,
    level: 1,
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert('Please enter a skill name');
      return;
    }

    onAddSkill(formData);

    // Reset form
    setFormData({
      name: '',
      description: '',
      cost: 0,
      level: 1,
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'cost' || name === 'level' ? Number(value) : value,
    }));
  };

  return (
    <form className="add-skill-form" onSubmit={handleSubmit}>
      <h3>Add New Skill</h3>

      <div className="form-group">
        <label htmlFor="name">Skill Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g., JavaScript Basics"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Brief description of the skill"
          rows="2"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="cost">Cost</label>
          <input
            type="number"
            id="cost"
            name="cost"
            value={formData.cost}
            onChange={handleChange}
            min="0"
          />
        </div>

        <div className="form-group">
          <label htmlFor="level">Level</label>
          <input
            type="number"
            id="level"
            name="level"
            value={formData.level}
            onChange={handleChange}
            min="1"
            max="10"
          />
        </div>
      </div>

      <button type="submit" className="btn-primary">
        Add Skill
      </button>
    </form>
  );
};

export default AddSkillForm;
