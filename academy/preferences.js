/* Runs before stylesheets: local guest preferences, no account or server implied. */
const LearningPreferences=(()=>{
 const defaults={theme:'system',language:'bilingual',interface:'en',textSize:100};let value;try{value={...defaults,...JSON.parse(localStorage.getItem('englishapp:preferences:v1')||'{}')}}catch{value={...defaults}}
 const valid={theme:['system','light','dark'],language:['bilingual','en','es'],interface:['en','es']};for(const k in valid)if(!valid[k].includes(value[k]))value[k]=defaults[k];value.textSize=[100,112,125].includes(value.textSize)?value.textSize:100;
 function apply(){const dark=value.theme==='dark'||value.theme==='system'&&matchMedia('(prefers-color-scheme:dark)').matches;document.documentElement.dataset.theme=dark?'dark':'light';document.documentElement.dataset.learningLanguage=value.language;document.documentElement.style.setProperty('--reading-scale',value.textSize/100);document.documentElement.lang=value.interface;document.dispatchEvent(new Event('englishapp:preferences'))}
 function set(changes){value={...value,...changes};try{localStorage.setItem('englishapp:preferences:v1',JSON.stringify(value))}catch{}apply()}
 matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{if(value.theme==='system')apply()});apply();return {get:()=>({...value}),set,reset:()=>{value={...defaults};set(value)}};
})();
