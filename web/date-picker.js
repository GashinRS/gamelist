export function dateValue(year, month, day) {
  if (!year) return '';
  return year + (month || day ? '-' + month : '') + (day ? '-' + day : '');
}

export function bindDatePicker(input) {
  const host = input.nextElementSibling;
  const [year='',month='',day=''] = input.value.split('-');
  const years = Array.from({length:new Date().getFullYear()-1899}, (_,i)=>String(new Date().getFullYear()-i));
  if (year && !years.includes(year)) years.unshift(year);
  const options = (values, selected, blank) => '<option value="">'+blank+'</option>'+values.map(([value,label])=>'<option value="'+value+'"'+(value===selected?' selected':'')+'>'+label+'</option>').join('');
  host.innerHTML = '<select aria-label="Year">'+options(years.map(y=>[y,y]),year,'Year')+'</select><select aria-label="Month">'+options(Array.from({length:12},(_,i)=>[String(i+1).padStart(2,'0'),new Date(2000,i).toLocaleString('en',{month:'short'})]),month,'Month')+'</select><select aria-label="Day"></select>';
  const [yearInput,monthInput,dayInput] = host.children;
  const update = (selectedDay=dayInput.value) => {
    const max = monthInput.value ? new Date(Number(yearInput.value)||2000,Number(monthInput.value),0).getDate() : 31;
    dayInput.innerHTML = options(Array.from({length:max},(_,i)=>[String(i+1).padStart(2,'0'),String(i+1)]),selectedDay,'Day');
    input.value = dateValue(yearInput.value,monthInput.value,dayInput.value);
  };
  yearInput.onchange = monthInput.onchange = () => update();
  dayInput.onchange = () => update();
  update(day);
}
