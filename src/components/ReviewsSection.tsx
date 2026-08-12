import React, { useState } from 'react';
import { REVIEWS } from '../data/restaurantData';
import { Star, MessageSquarePlus, CheckCircle2, ChevronLeft, ChevronRight, Quote, X } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [isWriteReviewOpen, setIsWriteReviewOpen] = useState(false);
  const [newReview, setNewReview] = useState({ author: '', rating: 5, text: '', favoriteDish: '' });
  const [reviewsList, setReviewsList] = useState(REVIEWS);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const nextReview = () => {
    setCurrentReviewIndex((prev) => (prev + 1) % reviewsList.length);
  };

  const prevReview = () => {
    setCurrentReviewIndex((prev) => (prev - 1 + reviewsList.length) % reviewsList.length);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.author || !newReview.text) return;

    const reviewObj = {
      id: 'rev-' + Date.now(),
      author: newReview.author,
      rating: newReview.rating,
      timeAgo: 'Just now',
      text: newReview.text,
      favoriteDish: newReview.favoriteDish || 'Multi-Cuisine Favorites',
    };

    setReviewsList([reviewObj, ...reviewsList]);
    setSubmittedSuccess(true);
    setTimeout(() => {
      setSubmittedSuccess(false);
      setIsWriteReviewOpen(false);
      setNewReview({ author: '', rating: 5, text: '', favoriteDish: '' });
    }, 2000);
  };

  return (
    <section id="reviews" className="py-24 bg-[#0D2B26] border-t border-[#D4AF37]/25 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#163832] border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-mono uppercase tracking-widest mb-3 shadow-[0_0_15px_rgba(212,175,55,0.15)]">
            <Star className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
            <span>4.8 Rating • 350+ Google Reviews</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light italic text-[#F3E9D2] mb-3">
            Guest <span className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-[#FFF5D6] via-[#F3E9D2] to-[#D4AF37]">Testimonials</span>
          </h2>
          <p className="text-[#F3E9D2]/80 font-light text-sm sm:text-base">
            Read what our patrons in Lalpur have to say about our food, hospitality, and ambiance.
          </p>
          <div className="w-20 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#F3E9D2] mx-auto mt-4 shadow-[0_0_8px_#D4AF37]" />
        </div>

        {/* Featured Testimonial Carousel */}
        <div className="max-w-4xl mx-auto bg-[#163832] border border-[#D4AF37]/35 p-5 sm:p-12 relative shadow-[0_0_40px_rgba(212,175,55,0.15)]">
          <Quote className="w-10 h-10 sm:w-12 sm:h-12 text-[#D4AF37]/20 absolute top-4 left-4 sm:top-6 sm:left-6" />

          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-1">
              {[...Array(reviewsList[currentReviewIndex].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37] fill-[#D4AF37]" />
              ))}
            </div>

            <p className="font-serif text-base sm:text-2xl text-[#F3E9D2] italic font-light leading-relaxed">
              "{reviewsList[currentReviewIndex].text}"
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-[#F3E9D2]/10">
              <div>
                <h4 className="font-bold text-[#D4AF37] text-base">
                  {reviewsList[currentReviewIndex].author}
                </h4>
                <div className="flex items-center gap-2 text-xs text-[#F3E9D2]/60 mt-0.5 font-mono">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified Guest
                  </span>
                  <span>•</span>
                  <span>{reviewsList[currentReviewIndex].timeAgo}</span>
                </div>
                {reviewsList[currentReviewIndex].favoriteDish && (
                  <p className="text-xs text-[#D4AF37] mt-1 font-light">
                    Favorite Dish: {reviewsList[currentReviewIndex].favoriteDish}
                  </p>
                )}
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prevReview}
                  className="p-3 bg-[#0D2B26] text-[#D4AF37] border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/20 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextReview}
                  className="p-3 bg-[#0D2B26] text-[#D4AF37] border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/20 transition-all cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Action button */}
        <div className="mt-12 text-center">
          <button
            onClick={() => setIsWriteReviewOpen(true)}
            className="px-8 py-3.5 border border-[#D4AF37] bg-[#163832] text-[#D4AF37] hover:bg-gradient-to-r hover:from-[#D4AF37] hover:to-[#F3E9D2] hover:text-[#0D2B26] font-bold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer inline-flex items-center gap-2 shadow-lg"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Share Your Dining Experience</span>
          </button>
        </div>

      </div>

      {/* Review Submission Modal */}
      {isWriteReviewOpen && (
        <div className="fixed inset-0 z-50 bg-[#0D2B26]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-[#163832] border border-[#D4AF37] p-6 shadow-[0_0_40px_rgba(212,175,55,0.25)]">
            <button
              onClick={() => setIsWriteReviewOpen(false)}
              className="absolute top-4 right-4 text-[#F3E9D2]/60 hover:text-[#D4AF37] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-light italic text-[#D4AF37] mb-1">
              Write a Review for Maya Multicuisine
            </h3>
            <p className="text-xs text-[#F3E9D2]/70 mb-6 font-light">
              Your feedback inspires our chefs and hospitality team in Ranchi.
            </p>

            {submittedSuccess ? (
              <div className="py-8 text-center text-emerald-400 space-y-2">
                <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-400 animate-bounce" />
                <p className="font-bold text-base">Thank you for your feedback!</p>
                <p className="text-xs text-[#F3E9D2]/70">Your review has been published.</p>
              </div>
            ) : (
              <form onSubmit={handleAddReview} className="space-y-4">
                <div>
                  <label className="block text-xs text-[#F3E9D2]/80 font-medium mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={newReview.author}
                    onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                    placeholder="e.g. Ankit Kumar"
                    className="w-full px-4 py-2.5 bg-[#0D2B26] border border-[#D4AF37]/30 text-[#F3E9D2] text-xs focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#F3E9D2]/80 font-medium mb-1">Favorite Dish</label>
                  <input
                    type="text"
                    value={newReview.favoriteDish}
                    onChange={(e) => setNewReview({ ...newReview, favoriteDish: e.target.value })}
                    placeholder="e.g. Crispy Chicken Sushi / Butter Chicken"
                    className="w-full px-4 py-2.5 bg-[#0D2B26] border border-[#D4AF37]/30 text-[#F3E9D2] text-xs focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#F3E9D2]/80 font-medium mb-1">Rating</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= newReview.rating
                              ? 'text-[#D4AF37] fill-[#D4AF37]'
                              : 'text-stone-700'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#F3E9D2]/80 font-medium mb-1">Your Experience *</label>
                  <textarea
                    required
                    rows={4}
                    value={newReview.text}
                    onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                    placeholder="Tell us about the food, ambiance, or service..."
                    className="w-full px-4 py-2.5 bg-[#0D2B26] border border-[#D4AF37]/30 text-[#F3E9D2] text-xs focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-[#D4AF37] via-[#F3E9D2] to-[#C5A059] text-[#0D2B26] font-bold text-xs uppercase tracking-[0.2em] hover:brightness-110 transition-all cursor-pointer shadow-lg"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
