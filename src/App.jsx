import React, { useState } from "react";

const AvailableHours = () => {
  const [formData, setFormData] = useState({
    weekly_slots: {
      monday: { mode: "pattern", blocks: [], slots: [] },
      tuesday: { mode: "pattern", blocks: [], slots: [] },
      wednesday: { mode: "pattern", blocks: [], slots: [] },
      thursday: { mode: "pattern", blocks: [], slots: [] },
      friday: { mode: "pattern", blocks: [], slots: [] },
      saturday: { mode: "pattern", blocks: [], slots: [] },
      sunday: { mode: "pattern", blocks: [], slots: [] },
    },
  });

  const [blocks, setBlocks] = useState([
    { from: "06:00", to: "08:00", days: [] },
  ]);

  // Add new block
  const addBlock = () => {
    setBlocks([...blocks, { from: "", to: "", days: [] }]);
  };

  // Update block
  const updateBlock = (index, field, value) => {
    const updated = [...blocks];
    updated[index][field] = value;
    setBlocks(updated);
  };

  // Toggle day selection
  const toggleDay = (index, day) => {
    const updated = [...blocks];
    const { days } = updated[index];
    updated[index].days = days.includes(day)
      ? days.filter((d) => d !== day)
      : [...days, day];
    setBlocks(updated);
  };

  // Save to formData.weekly_slots
  const saveSlots = () => {
    const newWeekly = { ...formData.weekly_slots };

    Object.keys(newWeekly).forEach((day) => {
      const dayBlocks = blocks.filter((b) => b.days.includes(day));
      newWeekly[day].blocks = dayBlocks.map((b) => ({
        from: b.from,
        to: b.to,
      }));
    });

    setFormData({ ...formData, weekly_slots: newWeekly });
    console.log("Updated weekly_slots:", newWeekly);
  };

  const daysList = [
    { key: "monday", label: "M" },
    { key: "tuesday", label: "T" },
    { key: "wednesday", label: "W" },
    { key: "thursday", label: "T" },
    { key: "friday", label: "F" },
    { key: "saturday", label: "S" },
    { key: "sunday", label: "S" },
  ];

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="font-semibold text-lg mb-3">Available Hours</h2>

      {blocks.map((block, index) => (
        <div
          key={index}
          className="flex flex-col md:flex-row items-center justify-between gap-4 border p-4 rounded-2xl mb-4 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">From:</label>
            <input
              type="time"
              value={block.from}
              onChange={(e) => updateBlock(index, "from", e.target.value)}
              className="border rounded-lg p-1 text-sm"
            />
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">To:</label>
            <input
              type="time"
              value={block.to}
              onChange={(e) => updateBlock(index, "to", e.target.value)}
              className="border rounded-lg p-1 text-sm"
            />
          </div>

          <div className="flex gap-1">
            {daysList.map((dayObj) => (
              <button
                key={dayObj.key}
                onClick={() => toggleDay(index, dayObj.key)}
                className={`w-7 h-7 rounded-md text-sm font-medium ${
                  block.days.includes(dayObj.key)
                    ? "bg-green-500 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {dayObj.label}
              </button>
            ))}
          </div>
        </div>
      ))}

      <div className="flex gap-3">
        <button
          onClick={addBlock}
          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm"
        >
          + Add Block
        </button>

        <button
          onClick={saveSlots}
          className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm"
        >
          Save Slots
        </button>
      </div>
    </div>
  );
};

export default AvailableHours;
