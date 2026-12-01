/* Original EnglishApp lessons. Sources support checking, not copied lesson text. */
var GrammarData = (() => {
  const lessons = [];
  const sources = {
    foundation: [{name:'British Council · A1–A2 grammar',url:'https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2'},{name:'British Council · Grammar reference',url:'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference'}],
    intermediate: [{name:'British Council · B1–B2 grammar',url:'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2'},{name:'British Council · Grammar reference',url:'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference'}],
    advanced: [{name:'Cambridge · English Grammar Today',url:'https://dictionary.cambridge.org/grammar/british-grammar/using-english'},{name:'British Council · Emphasis',url:'https://learnenglish.britishcouncil.org/free-resources/grammar/c1/emphasis-cleft-sentences-inversion-auxiliaries'}]
  };
  const q = (prompt, options, index, why) => ({type:'choice',prompt,options,answers:[options[index]],why});
  const t = (prompt, answers, why) => ({type:'text',prompt,answers:Array.isArray(answers)?answers:[answers],why});
  const o = (prompt, answer, why) => ({type:'order',prompt,answers:[answer],words:answer.split(' ').reverse(),why});
  const add = (id,level,block,title,c) => {
    if(lessons.some(l=>l.id===id))throw Error('Duplicate grammar id: '+id);
    lessons.push({id,level,block,title,objectives:[c.goal],...c,editorialStatus:'developed-internal-review',sources:c.sources||sources[['A1','A2'].includes(level)?'foundation':['B1','B2'].includes(level)?'intermediate':'advanced']});
  };
  return {lessons,add,q,t,o,sources};
})();
