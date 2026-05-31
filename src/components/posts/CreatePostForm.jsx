import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Send, Shield } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useQueryClient } from '@tanstack/react-query';

const moods = [
  { value: 'triste', label: '😢 Triste' },
  { value: 'anxieux', label: '😰 Anxieux' },
  { value: 'en colère', label: '😤 En colère' },
  { value: 'confus', label: '😕 Confus' },
  { value: 'espoir', label: '🌱 Espoir' },
  { value: 'soulagé', label: '😌 Soulagé' },
];

const categories = ['anxiété', 'dépression', 'relations', 'travail', 'études', 'famille', 'autre'];

export default function CreatePostForm() {
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('');
  const [category, setCategory] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const queryClient = useQueryClient();

  const handleSubmit = async () => {
    if (!content.trim()) return;
    setSubmitting(true);
    const data = { content: content.trim(), likes: 0, replies_count: 0 };
    if (mood) data.mood = mood;
    if (category) data.category = category;
    await base44.entities.AnonymousPost.create(data);
    setContent('');
    setMood('');
    setCategory('');
    queryClient.invalidateQueries({ queryKey: ['anonymous-posts'] });
    setSubmitting(false);
  };

  return (
    <Card className="border-primary/10 bg-card shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground">Publication anonyme et sécurisée</span>
        </div>

        <Textarea
          placeholder="Partagez ce que vous ressentez... Votre identité restera anonyme."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="min-h-[120px] resize-none border-border/50 focus:border-primary/30 mb-4"
        />

        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex gap-3">
            <Select value={mood} onValueChange={setMood}>
              <SelectTrigger className="w-[150px] h-9 text-sm">
                <SelectValue placeholder="Humeur" />
              </SelectTrigger>
              <SelectContent>
                {moods.map(m => (
                  <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-[150px] h-9 text-sm">
                <SelectValue placeholder="Catégorie" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(c => (
                  <SelectItem key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={handleSubmit}
            disabled={!content.trim() || submitting}
            className="rounded-xl gap-2"
          >
            <Send className="w-4 h-4" />
            Publier
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}