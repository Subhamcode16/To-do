export const DateUtils = {
  formatDate: (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[date.getMonth()] + ' ' + date.getDate();
  },
  formatFullDate: (date) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return days[date.getDay()] + ', ' + months[date.getMonth()] + ' ' + date.getDate() + ', ' + date.getFullYear();
  },
  isToday: (dateString) => {
    if (!dateString) return false;
    const today = new Date();
    const date = new Date(dateString);
    return today.toDateString() === date.toDateString();
  },
  isPast: (dateString) => {
    if (!dateString) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const date = new Date(dateString);
    return date < today;
  },
  isThisWeek: (dateString) => {
    if (!dateString) return false;
    const today = new Date();
    const date = new Date(dateString);
    const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    return date >= today && date <= weekFromNow;
  },
  isOverdue: (dueDate) => {
    if (!dueDate) return false;
    return DateUtils.isPast(dueDate) && !DateUtils.isToday(dueDate);
  }
};