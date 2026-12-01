/* Topic-specific assessment refinements: meaning and controlled transformation. */
(() => {
const {q:Q,t:T}=GrammarData, get=id=>GrammarData.lessons.find(l=>l.id===id);
get('c2-aspect').challenge=[
Q('A colleague says “I had hoped for a clearer explanation.” Which inference is plausible but not a logical entailment?',['The explanation may have disappointed the speaker.','The speaker never received any explanation.','The speaker is making an unconditional future promise.'],0,'Had hoped puede sugerir una expectativa frustrada; no afirma necesariamente ausencia total de explicación.'),
T('Use will + perfect for a present inference: They probably received the message before now. Begin They will…','They will have received the message by now.','Will have puede expresar inferencia retrospectiva; by now establece el punto actual.'),
Q('Both are grammatical. Which foregrounds completed quantity?',['She has written four reports this week.','She has been writing reports all week.'],0,'La primera cuenta productos terminados; la segunda enfoca el proceso y su duración.')
];
get('c2-focus').challenge=[
T('Focus on the object, using an it-cleft: The wording caused the confusion. Begin It was the wording…','It was the wording that caused the confusion.','La cleft coloca wording en foco y mantiene el contenido causal.'),
T('Front the restrictive time clause: We understood the risk only after the review. Begin Only after the review…','Only after the review did we understand the risk.','La restricción temporal inicial requiere did + sujeto + base.'),
Q('You must correct WHO called, not WHEN. Choose the relevant correction.',['It was Leo who called yesterday.','It was yesterday that Leo called.'],0,'La primera contrasta personas; la segunda, momentos. Las dos son gramaticales.')
];
get('c2-clauses').challenge=[
Q('“Not all the proposals were rejected.” Which conclusion is warranted?',['At least one proposal was not rejected.','Every proposal was accepted.','No proposal was accepted.'],0,'No todos fueron rechazados implica al menos uno no rechazado; no permite concluir aceptación universal.'),
Q('“We will proceed only if consent is obtained.” Which additional claim does this NOT establish?',['Consent alone guarantees that we proceed.','Consent is necessary for proceeding.'],0,'Only if fija necesidad, no suficiencia.'),
T('Preserve the distinction between not necessary and definitely false: The result may still be correct. Rewrite with not necessarily wrong.','The result is not necessarily wrong.','La negación afecta a necessarily, sin afirmar que el resultado sea definitivamente correcto.')
];
get('c2-ellipsis').challenge=[
T('Omit the repeated verb only: Ana ordered tea and Leo ordered coffee.','Ana ordered tea and Leo coffee.','El paralelismo permite gapping de ordered sin alterar quién pidió cada cosa.'),
T('Use a negative perfect auxiliary without a contraction: I have checked the dates, but Nora ___.','has not','Has not mantiene el perfecto y concuerda con Nora; checked the dates se recupera.'),
Q('Which continuation is more natural for the state “I own a flat”?',['My sister does too.','My sister does so too.'],0,'La elipsis con does es más natural que do so con este estado.')
];
get('c2-hedging').challenge=[
T('Limit the claim to a tendency. Replace always occurs in winter with tends to occur in winter: This pattern always occurs in winter.','This pattern tends to occur in winter.','Tends to elimina la universalidad sin negar la regularidad.'),
Q('A small exploratory sample supports a possible association, not causation. Which claim is calibrated?',['The findings suggest a possible association in this sample.','The findings establish a universal causal mechanism.','The findings rule out every competing interpretation.'],0,'Se conserva el alcance de la muestra y la fuerza limitada de la evidencia.'),
T('Use appears + perfect infinitive for an earlier action: It seems that she submitted the form earlier. Begin She appears…','She appears to have submitted the form earlier.','Appears marca cautela; to have submitted conserva anterioridad.')
];
get('c2-patterns').challenge=[
Q('You prefer that ANOTHER person remain silent. Which matches that meaning?',["I'd rather you didn't speak.","I'd rather not speak."],0,'La primera expresa preferencia sobre you; la segunda, sobre quien habla.'),
T('Use cannot help + -ing without changing the action: I cannot avoid smiling.','I cannot help smiling.','Cannot help smiling es el patrón idiomático de no poder evitarlo.'),
Q('“The visitors are supposed to sign in.” What remains open?',['Whether they actually sign in.','Whether signing in is expected.'],0,'Supposed to establece expectativa o norma, pero no su cumplimiento.')
];
get('c2-transformations').challenge=[
T('Preserve agent and perfect aspect in a passive: The editor has checked the dates.','The dates have been checked by the editor.','Se conservan editor como agente, dates como paciente y el perfecto.'),
T('Use negative inversion without changing the past perfect: We had never encountered such a discrepancy.','Never had we encountered such a discrepancy.','La inversión modifica el foco manteniendo had encountered.'),
T('Retain concession and the finite clause: Despite it was late, we stayed. Replace only the incompatible linker.','Although it was late, we stayed.','Although selecciona la cláusula finita; la concesión y los eventos se mantienen.')
];
for(const l of GrammarData.lessons){
  if(l.id.includes('inversion'))l.sources=[{name:'Cambridge · Inversion',url:'https://dictionary.cambridge.org/grammar/british-grammar/inversion'}];
  if(l.id.includes('ellipsis'))l.sources=[{name:'Cambridge · Ellipsis and substitution',url:'https://dictionary.cambridge.org/grammar/british-grammar/ellipsis'}];
  if(l.id==='b2-conditionals')l.sources=[{name:'British Council · Third and mixed conditionals',url:'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-third-mixed'}];
  if(l.id==='b2-wishes')l.sources=[{name:'British Council · Wishes and hypotheses',url:'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/wishes-hypotheses'}];
  if(l.id==='c1-clefts'||l.id==='c2-focus')l.sources=[{name:'British Council · Clefts, inversion and auxiliaries',url:'https://learnenglish.britishcouncil.org/free-resources/grammar/c1/emphasis-cleft-sentences-inversion-auxiliaries'}];
}
})();
