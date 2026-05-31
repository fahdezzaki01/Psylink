import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, MessageCircle } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const moodEmojis = {
  'triste': '😢',
  'anxieux': '😰',
  'en colère': '😤',
  'confus': '😕',
  'espoir': '🌱',
  'soulagé': '😌'
};

const categoryStyles = {
  'anxiété': 'bg-chart-1/10 text-chart-1 border-chart-1/20',
  'dépression': 'bg-accent/10 text-accent border-accent/20',
  'relations': 'bg-primary/10 text-primary border-primary/20',
  'travail': 'bg-chart-4/10 text-chart-4 border-chart-4/20',
  'études': 'bg-chart-2/10 text-chart-2 border-chart-2/20',
  'famille': 'bg-chart-3/10 text-chart-3 border-chart-3/20',
  'autre': 'bg-muted text-muted-foreground border-border',
};

export default function PostCard({ post, onReplyClick }) {
  const [likes, setLikes] = useState(post.likes || 0);
  const [liked, setLiked] = useState(false);

  const handleLike = async () => {
    const newLikes = liked ? likes - 1 : likes + 1;
    setLikes(newLikes);
    setLiked(!liked);
    await base44.entities.AnonymousPost.update(post.id, { likes: newLikes });
  };

  return (
    <Card className="border-border/50 hover:shadow-md transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            {post.mood && (
              <span className="text-xl">{moodEmojis[post.mood]}</span>
            )}
            {post.category && (
              <Badge variant="outline" className={`text-xs ${categoryStyles[post.category] || ''}`}>
                {post.category}
              </Badge>
            )}
          </div>
          <span className="text-xs text-muted-foreground">
            {post.created_date && format(new Date(post.created_date), "d MMM yyyy", { locale: fr })}
          </span>
        </div>

        <p className="text-foreground leading-relaxed mb-5 whitespace-pre-wrap">
          {post.content}
        </p>

        <div className="flex items-center gap-4 pt-3 border-t border-border/50">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLike}
            className={`gap-2 rounded-lg ${liked ? 'text-primary' : 'text-muted-foreground'}`}
          >
            <Heart className={`w-4 h-4 ${liked ? 'fill-primary' : ''}`} />
            <span className="text-xs">{likes} soutien{likes !== 1 ? 's' : ''}</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onReplyClick(post)}
            className="gap-2 rounded-lg text-muted-foreground"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="text-xs">{post.replies_count || 0} réponse{(post.replies_count || 0) !== 1 ? 's' : ''}</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}