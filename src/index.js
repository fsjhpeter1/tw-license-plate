// Format check only: a matching plate is not proof it was issued.
const PATTERNS=[
 {re:/^[A-Z]{3}\d{4}$/,format:'ABC-1234',kind:'car-or-motorcycle-current'},
 {re:/^[A-Z]{2}\d{4}$/,format:'AB-1234',kind:'car-legacy'},
 {re:/^\d{4}[A-Z]{2}$/,format:'1234-AB',kind:'car-legacy'},
 {re:/^\d{3}[A-Z]{3}$/,format:'123-ABC',kind:'motorcycle-legacy'},
 {re:/^[A-Z]{3}\d{3}$/,format:'ABC-123',kind:'motorcycle-legacy'},
];
export function normalizePlate(input){
  if(typeof input!=='string') return '';
  return input.toUpperCase().replace(/[\s-]/g,'');
}
export function checkTaiwanPlate(input){
  const normalized=normalizePlate(input);
  if(!normalized) return {valid:false,normalized:'',reason:'empty'};
  const hit=PATTERNS.find(p=>p.re.test(normalized));
  if(!hit) return {valid:false,normalized,reason:'unknown-format'};
  const split=hit.format.indexOf('-');
  const display=normalized.slice(0,split)+'-'+normalized.slice(split);
  return {valid:true,normalized,display,format:hit.format,kind:hit.kind};
}
export default checkTaiwanPlate;
