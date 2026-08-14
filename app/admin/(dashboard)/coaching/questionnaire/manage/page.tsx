"use client";

import { useState } from "react";
import { Button, Input, Modal } from "@/components/ui";
import { Plus, GripVertical, Settings, Copy, Trash2, Edit2, CheckSquare, AlignLeft, UploadCloud, X } from "lucide-react";
import { toast } from "sonner";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

const INITIAL_QUESTIONS = [
  { id: 1, type: "Text (Short)", icon: AlignLeft, q: "What is your primary fitness goal?", required: true },
  { id: 2, type: "Text (Long)", icon: AlignLeft, q: "Describe your current diet and eating habits in detail.", required: true },
  { id: 3, type: "Multiple Choice", icon: CheckSquare, q: "How many days per week can you realistically train?", required: true, options: ["2 Days", "3 Days", "4 Days", "5+ Days"] },
  { id: 4, type: "Multiple Choice", icon: CheckSquare, q: "Do you have access to a fully equipped gym?", required: true, options: ["Yes, Commercial Gym", "Home Gym", "Dumbbells Only", "Bodyweight Only"] },
  { id: 5, type: "File Upload", icon: UploadCloud, q: "Upload your current physique photos (Front, Back, Side).", required: false },
];

export default function QuestionnaireManagePage() {
  const [questions, setQuestions] = useState(INITIAL_QUESTIONS);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [newQuestionText, setNewQuestionText] = useState("");
  const [newQuestionType, setNewQuestionType] = useState("Text (Short)");
  const [newQuestionOptions, setNewQuestionOptions] = useState<string[]>([""]);
  const [editingQuestionId, setEditingQuestionId] = useState<number | null>(null);

  const openAddModal = () => {
    setEditingQuestionId(null);
    setNewQuestionText("");
    setNewQuestionType("Text (Short)");
    setNewQuestionOptions([""]);
    setIsAddModalOpen(true);
  };

  const handleEditClick = (q: any) => {
    setEditingQuestionId(q.id);
    setNewQuestionText(q.q);
    setNewQuestionType(q.type);
    setNewQuestionOptions(q.options || [""]);
    setIsAddModalOpen(true);
  };
  
  // Settings state
  const [requireOnLogin, setRequireOnLogin] = useState(true);
  const [allowEditLater, setAllowEditLater] = useState(false);
  const [notifyCoach, setNotifyCoach] = useState(true);

  const handleDelete = (id: number) => {
    setQuestions(questions.filter(q => q.id !== id));
    toast.info("Question deleted.");
  };

  const handleAddQuestion = () => {
    if (!newQuestionText) return;
    
    let icon = AlignLeft;
    if (newQuestionType === "Multiple Choice") icon = CheckSquare;
    if (newQuestionType === "File Upload") icon = UploadCloud;
    
    const newQ: any = {
      id: Date.now(),
      type: newQuestionType,
      icon: icon,
      q: newQuestionText,
      required: true
    };
    
    if (newQuestionType === "Multiple Choice") {
      newQ.options = newQuestionOptions.filter(o => o.trim() !== "");
    }
    
    if (editingQuestionId) {
      setQuestions(questions.map(q => q.id === editingQuestionId ? { ...newQ, id: editingQuestionId } : q));
      toast.success("Question updated successfully!");
    } else {
      setQuestions([...questions, newQ]);
      toast.success("Question added successfully!");
    }
    
    setIsAddModalOpen(false);
  };

  const onDragEnd = (result: any) => {
    if (!result.destination) return;
    const items = Array.from(questions);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setQuestions(items);
  };

  const handleUpdateOption = (index: number, value: string) => {
    const newOptions = [...newQuestionOptions];
    newOptions[index] = value;
    setNewQuestionOptions(newOptions);
  };

  const handleAddOption = () => {
    setNewQuestionOptions([...newQuestionOptions, ""]);
  };

  const handleRemoveOption = (index: number) => {
    setNewQuestionOptions(newQuestionOptions.filter((_, i) => i !== index));
  };

  const handleSaveSettings = () => {
    setIsSettingsModalOpen(false);
    toast.success("Form settings saved successfully!");
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display text-3xl uppercase tracking-wider text-on-surface">Questionnaire Manager</h1>
          <p className="text-on-surface-variant text-sm mt-1">Design the onboarding intake form for new clients.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" className="flex items-center gap-2" onClick={() => setIsSettingsModalOpen(true)}>
            <Settings className="w-4 h-4" />
            <span>Form Settings</span>
          </Button>
          <Button className="flex items-center gap-2" onClick={openAddModal}>
            <Plus className="w-4 h-4" />
            <span>Add Question</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-surface-container-low border border-white/5 p-6 rounded-2xl flex items-center justify-between mb-8 border-dashed">
            <div>
              <h2 className="text-on-surface font-medium">Onboarding Form</h2>
              <p className="text-sm text-on-surface-variant mt-1">Drag and drop to reorder questions.</p>
            </div>
            <div className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-xs tracking-wider uppercase font-medium">
              Live
            </div>
          </div>

          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="questions">
              {(provided) => (
                <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                  {questions.map((item, idx) => (
                    <Draggable key={item.id} draggableId={item.id.toString()} index={idx}>
                      {(provided) => (
                        <div 
                          ref={provided.innerRef} 
                          {...provided.draggableProps} 
                          className="bg-surface border border-white/5 rounded-xl p-4 flex gap-4 group hover:border-white/10 transition-colors"
                        >
                          <div {...provided.dragHandleProps} className="cursor-grab text-on-surface-variant/50 hover:text-on-surface-variant mt-1">
                            <GripVertical className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-3">
                              <div className="flex items-center gap-2">
                                <span className="text-on-surface font-medium">{idx + 1}. {item.q}</span>
                                {item.required && <span className="text-red-400 text-lg leading-none">*</span>}
                              </div>
                              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-1.5 text-on-surface-variant hover:text-on-surface hover:bg-white/5 rounded"><Copy className="w-4 h-4" /></button>
                                <button onClick={() => handleEditClick(item)} className="p-1.5 text-on-surface-variant hover:text-primary-container hover:bg-white/5 rounded"><Edit2 className="w-4 h-4" /></button>
                                <button onClick={() => handleDelete(item.id)} className="p-1.5 text-on-surface-variant hover:text-error hover:bg-white/5 rounded"><Trash2 className="w-4 h-4" /></button>
                              </div>
                            </div>
                
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 text-xs font-label-caps tracking-widest uppercase text-on-surface-variant bg-surface-container-low px-2 py-1 rounded">
                    <item.icon className="w-3 h-3" />
                    {item.type}
                  </span>
                  
                  {item.options && (
                    <div className="flex gap-2 flex-wrap text-sm text-on-surface-variant">
                      {item.options.map((opt, i) => (
                        <span key={i} className="border border-white/10 rounded-full px-3 py-0.5">○ {opt}</span>
                      ))}
                    </div>
                  )}
                  {item.type === "File Upload" && (
                    <div className="border border-white/10 border-dashed rounded-lg px-4 py-2 text-sm text-on-surface-variant flex items-center gap-2 w-full max-w-sm">
                      <UploadCloud className="w-4 h-4" /> Drop files here
                    </div>
                  )}
                  {item.type.includes("Text") && (
                    <div className="border border-white/10 rounded-lg px-4 py-2 text-sm text-on-surface-variant w-full max-w-sm bg-surface-container-low/50">
                      Text input area...
                    </div>
                  )}
                </div>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
          
          <button onClick={openAddModal} className="w-full bg-surface-container-low/30 hover:bg-surface-container-low border border-white/5 border-dashed rounded-xl p-4 flex items-center justify-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors mt-4">
            <Plus className="w-4 h-4" /> Add Another Question
          </button>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="bg-surface rounded-2xl border border-white/5 p-6">
            <h3 className="font-label-caps uppercase tracking-widest text-sm text-on-surface-variant mb-4">Question Types</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-3 bg-surface-container-low rounded-lg text-sm text-on-surface flex items-center gap-3 hover:bg-white/5 transition-colors border border-transparent hover:border-white/10">
                <AlignLeft className="w-4 h-4 text-on-surface-variant" /> Short Text
              </button>
              <button className="w-full text-left px-4 py-3 bg-surface-container-low rounded-lg text-sm text-on-surface flex items-center gap-3 hover:bg-white/5 transition-colors border border-transparent hover:border-white/10">
                <AlignLeft className="w-4 h-4 text-on-surface-variant" /> Paragraph
              </button>
              <button className="w-full text-left px-4 py-3 bg-surface-container-low rounded-lg text-sm text-on-surface flex items-center gap-3 hover:bg-white/5 transition-colors border border-transparent hover:border-white/10">
                <CheckSquare className="w-4 h-4 text-on-surface-variant" /> Multiple Choice
              </button>
              <button className="w-full text-left px-4 py-3 bg-surface-container-low rounded-lg text-sm text-on-surface flex items-center gap-3 hover:bg-white/5 transition-colors border border-transparent hover:border-white/10">
                <UploadCloud className="w-4 h-4 text-on-surface-variant" /> File Upload
              </button>
            </div>
          </div>

          <div className="bg-surface rounded-2xl border border-white/5 p-6">
            <h3 className="font-label-caps uppercase tracking-widest text-sm text-on-surface-variant mb-4">Form Link</h3>
            <div className="flex flex-col gap-3">
              <input type="text" readOnly value="https://app.onlinecoach.com/f/xY9z2p" className="w-full bg-surface-container-low border border-white/10 rounded-lg px-3 py-2 text-xs text-on-surface font-mono" />
              <Button variant="secondary" className="w-full text-xs py-2">Copy Link</Button>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title={editingQuestionId ? "Edit Question" : "Add Question"}
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button onClick={handleAddQuestion}>Save Question</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input 
            label="Question Text" 
            placeholder="e.g. Any injuries?" 
            value={newQuestionText}
            onChange={e => setNewQuestionText(e.target.value)}
          />
          <div className="w-full">
            <label className="block text-sm font-label-caps uppercase tracking-widest text-on-surface-variant mb-2">Question Type</label>
            <select 
              className="w-full bg-surface-container-low border border-white/10 rounded-lg px-4 py-3 text-on-surface focus:outline-none"
              value={newQuestionType}
              onChange={e => setNewQuestionType(e.target.value)}
            >
              <option value="Text (Short)">Text (Short)</option>
              <option value="Text (Long)">Text (Long)</option>
              <option value="Multiple Choice">Multiple Choice</option>
              <option value="File Upload">File Upload</option>
            </select>
          </div>
          {newQuestionType === "Multiple Choice" && (
            <div className="w-full space-y-3">
              <label className="block text-sm font-label-caps uppercase tracking-widest text-on-surface-variant mb-2">Options</label>
              {newQuestionOptions.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-on-surface-variant font-medium min-w-[20px]">{String.fromCharCode(65 + idx)}.</span>
                  <input 
                    type="text"
                    className="flex-1 bg-surface-container-low border border-white/10 rounded-lg px-4 py-2 text-sm text-on-surface focus:outline-none"
                    placeholder={`Option ${idx + 1}`}
                    value={opt}
                    onChange={e => handleUpdateOption(idx, e.target.value)}
                  />
                  {newQuestionOptions.length > 1 && (
                    <button 
                      onClick={() => handleRemoveOption(idx)}
                      className="p-2 text-on-surface-variant hover:text-error hover:bg-error/10 rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <Button variant="secondary" className="w-full mt-2 text-xs py-2 flex items-center justify-center gap-2" onClick={handleAddOption}>
                <Plus className="w-3 h-3" /> Add Another Option
              </Button>
            </div>
          )}
        </div>
      </Modal>

      <Modal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        title="Form Settings"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setIsSettingsModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveSettings}>Save Settings</Button>
          </div>
        }
      >
        <div className="space-y-6">
          <p className="text-sm text-on-surface-variant mb-4">Control how and when clients interact with this questionnaire.</p>
          
          <label className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl border border-white/5 cursor-pointer hover:border-white/10 transition-colors">
            <div>
              <div className="font-medium text-on-surface mb-1">Require on First Login</div>
              <div className="text-sm text-on-surface-variant">New clients must complete this form before accessing the app.</div>
            </div>
            <div className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2 bg-primary-container">
              <span className={`inline-block h-4 w-4 transform rounded-full bg-black transition-transform ${requireOnLogin ? 'translate-x-6' : 'translate-x-1'}`} onClick={() => setRequireOnLogin(!requireOnLogin)} />
            </div>
          </label>

          <label className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl border border-white/5 cursor-pointer hover:border-white/10 transition-colors">
            <div>
              <div className="font-medium text-on-surface mb-1">Allow Editing Answers</div>
              <div className="text-sm text-on-surface-variant">Clients can return and edit their answers later from their profile.</div>
            </div>
            <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${allowEditLater ? 'bg-primary-container' : 'bg-white/20'}`}>
              <span className={`inline-block h-4 w-4 transform rounded-full bg-black transition-transform ${allowEditLater ? 'translate-x-6' : 'translate-x-1'}`} onClick={() => setAllowEditLater(!allowEditLater)} />
            </div>
          </label>

          <label className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl border border-white/5 cursor-pointer hover:border-white/10 transition-colors">
            <div>
              <div className="font-medium text-on-surface mb-1">Notify on Completion</div>
              <div className="text-sm text-on-surface-variant">Send an email/notification to you when a client completes the form.</div>
            </div>
            <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${notifyCoach ? 'bg-primary-container' : 'bg-white/20'}`}>
              <span className={`inline-block h-4 w-4 transform rounded-full bg-black transition-transform ${notifyCoach ? 'translate-x-6' : 'translate-x-1'}`} onClick={() => setNotifyCoach(!notifyCoach)} />
            </div>
          </label>
        </div>
      </Modal>
    </div>
  );
}
