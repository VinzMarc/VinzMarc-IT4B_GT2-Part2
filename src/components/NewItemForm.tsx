import { useEffect, useRef, useState, type FormEvent, type ChangeEvent } from "react";
import type { Item } from "../types/index";

export interface NewItemFormProps {
  onAddItem: (item: Omit<Item, "id" | "reportedAt" | "isClaimed">) => void;
}

export function NewItemForm({ onAddItem }: NewItemFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState<"lost" | "found">("lost");
  const [reportedBy, setReportedBy] = useState("");
  const titleInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim() || !location.trim() || !reportedBy.trim()) {
      return;
    }

    onAddItem({
      title: title.trim(),
      description: description.trim(),
      location: location.trim(),
      type,
      reportedBy: reportedBy.trim(),
    });

    setTitle("");
    setDescription("");
    setLocation("");
    setReportedBy("");
    setType("lost");
    titleInputRef.current?.focus();
  };

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;

    if (name === "title") {
      setTitle(value);
    }
    if (name === "description") {
      setDescription(value);
    }
    if (name === "location") {
      setLocation(value);
    }
    if (name === "reportedBy") {
      setReportedBy(value);
    }
    if (name === "type") {
      setType(value as "lost" | "found");
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <h2>Report an Item</h2>
      <label>
        Title
        <input
          name="title"
          value={title}
          onChange={handleInputChange}
          placeholder="Black backpack"
          required
        />
      </label>
      <label>
        Description
        <textarea
          name="description"
          value={description}
          onChange={handleInputChange}
          placeholder="Found near the library entrance"
        />
      </label>
      <label>
        Location
        <input
          name="location"
          value={location}
          onChange={handleInputChange}
          placeholder="Library" 
          required
        />
      </label>
      <label>
        Type
        <select name="type" value={type} onChange={handleInputChange}>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>
      </label>
      <label>
        Reported by
        <input
          name="reportedBy"
          value={reportedBy}
          onChange={handleInputChange}
          placeholder="Jane Doe"
          required
        />
      </label>
      <button type="submit">Add item</button>
    </form>
  );
}
