import axios from 'axios';

export const subjects = [
  { key: 'html', label: 'HTML', color: 'text-html', bg: 'bg-html', border: 'border-html' },
  { key: 'css', label: 'CSS', color: 'text-css', bg: 'bg-css', border: 'border-css' },
  { key: 'js', label: 'JavaScript', color: 'text-js', bg: 'bg-js', border: 'border-js' },
];

export default axios.create({ baseURL: '/api', withCredentials: true });
