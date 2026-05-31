import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import PostCard from '@/components/posts/PostCard';
import CreatePostForm from '@/components/posts/CreatePostForm';
import ReplyDialog from '@/components/posts/ReplyDialog';
import FloralDecor from '@/components/layout/FloralDecor';

const categories = ['tout', 'anxiété', 'dépression', 'relations', 'travail', 'études', 'famille', 'autre'];

export default function AnonymousPosts() {
  const [activeCategory, setActiveCategory] = useState('tout');
  const [selectedPost, setSelectedPost] = useState(null);

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ['anonymous-posts'],
    queryFn: () => base44.entities.AnonymousPost.list('-created_date', 50),
  });

  const filtered = activeCategory === 'tout' 
    ? posts 
    : posts.filter(p => p.category === activeCategory);

  return (
    <div className="relative p-6 lg:p-10 max-w-3xl mx-auto">
      <FloralDecor variant="top-right" className="w-[150px] h-[150px]" />
      
      <div className="mb-10">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">
          Espace anonyme
        </h1>
        <p className="text-muted-foreground text-lg">
          Partagez vos pensées en toute sécurité. Ici, tout le monde est anonyme.
        </p>
      </div>

      <div className="mb-8">
        <CreatePostForm />
      </div>

      <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mb-6">
        <TabsList className="flex-wrap h-auto gap-1 bg-muted/50 p-1.5 rounded-xl">
          {categories.map(c => (
            <TabsTrigger key={c} value={c} className="rounded-lg text-xs capitalize">
              {c}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="space-y-4">
        {isLoading ? (
          Array(3).fill(0).map((_, i) => (
            <div key={i} className="p-6 rounded-xl border border-border/50">
              <Skeleton className="h-4 w-20 mb-4" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))
        ) : (
          <AnimatePresence>
            {filtered.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <PostCard post={post} onReplyClick={setSelectedPost} />
              </motion.div>
            ))}
          </AnimatePresence>
        )}

        {!isLoading && filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">Aucun post pour le moment.</p>
            <p className="text-muted-foreground text-sm mt-1">Soyez le premier à partager !</p>
          </div>
        )}
      </div>

      <ReplyDialog
        post={selectedPost}
        open={!!selectedPost}
        onClose={() => setSelectedPost(null)}
      />
    </div>
  );
}