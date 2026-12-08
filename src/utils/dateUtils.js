/* Date utility file */

export function formatDate(dateString){
     // Split the date into year, month and day
     const [year, month, day] = dateString.split('-').map(Number);

     // Create a date using the local calendar date
     const date = new Date(year, month - 1, day);

     // Format the date into variables
     const dateWeekday = date.toLocaleDateString('en-CA', {
          weekday: 'long'
     });
     const dateMonth = date.toLocaleDateString('en-CA', {
          month: 'short'
     });
     const dateNumber = date.toLocaleDateString('en-CA', {
          day: 'numeric'
     });

     return {dateWeekday, dateMonth, dateNumber};
}