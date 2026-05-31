import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Send, Shield } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function ReplyDialog({ post, open, onClose }) {
  const [reply, setReply] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const queryClient = useQueryClient();

  const { data: replies = [] } = useQuery({
    queryKey: ['replies', post?.id],
    queryFn: () => base44.entities.PostReply.filter({ post_id: post.id }, '-created_date'),
    enabled: !!post?.id,
  });

  const handleSubmit = async () => {
    if (!reply.trim()) return;
    setSubmitting(true);
    await base44.entities.PostReply.create({ post_id: post.id, content: reply.trim() });
    await base44.entities.AnonymousPost.update(post.id, { replies_count: (post.replies_count || 0) + 1 });
    setReply('');
    queryClient.invalidateQueries({ queryKey: ['replies', post.id] });
    queryClient.invalidateQueries({ queryKey: ['anonymous-posts'] });
    setSubmitting(false);
  };

  if (!post) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="font-heading">Réponses</DialogTitle>
        </DialogHeader>

        <div className="bg-muted/50 rounded-xl p-4 mb-4">
          <p className="text-sm text-foreground leading-relaxed">{post.content}</p>
          {post.category && (
            <Badge variant="outline" className="mt-2 text-xs">{post.category}</Badge>
          )}
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 mb-4 max-h-[300px]">
          {replies.length === 0 ? (
            <p className="text-center text-muted-foreground text-sm py-8">
              Pas encore de réponses. Soyez le premier à répondre !
            </p>
          ) : (
            replies.map(r => (
              <div key={r.id} className="bg-card border border-border/50 rounded-xl p-4">
                <p className="text-sm text-foreground leading-relaxed">{r.content}</p>
                <span className="text-xs text-muted-foreground mt-2 block">
                  {r.created_date && format(new Date(r.created_date), "d MMM yyyy, HH:mm", { locale: fr })}
                </span>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center gap-2 pt-3 border-t border-border">
          <div className="flex items-center gap-1 text-xs text-muted-foreground mr-2">
            <Shield className="w-3 h-3" />
            Anonyme
          </div>
          <Textarea
            placeholder="Votre réponse bienveillante..."
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            className="min-h-[60px] resize-none flex-1"
          />
          <Button
            onClick={handleSubmit}
            disabled={!reply.trim() || submitting}
            size="icon"
            className="rounded-xl"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}