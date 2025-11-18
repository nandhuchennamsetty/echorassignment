const TransformService = {
  transformSentence: async (sentence) => {
    try {
      let wordCount = sentence.split(' ').length;
      let seqUniqueWords = [];
      let uniqueWords = sentence.split(' ').map((word) => word.toLowerCase());
      uniqueWords.forEach((word) => {
        if (!seqUniqueWords.includes(word)) {
          seqUniqueWords.push(word);
        }
      });
      let reverseSentence = sentence.split(' ').reverse().join(' ');
      return {
        word_count: wordCount,
        unique_words: seqUniqueWords,
        reversed_sentence: reverseSentence,
      };
    } catch (error) {
      return { err: true, msg:'Error processing sentence' };
    }
  },
};
module.exports = TransformService;
