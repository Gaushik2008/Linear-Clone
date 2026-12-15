import { initialIssues, type Issue, statuses, priorities } from './model';
export const STORAGE_KEY = 'linear-clone-issues-v1';
export function loadIssues(): Issue[] { try { const raw=localStorage.getItem(STORAGE_KEY); if(!raw) return initialIssues; const value:unknown=JSON.parse(raw); if(!Array.isArray(value)) return initialIssues; if(!value.every(x=>x && typeof x==='object' && typeof x.id==='string' && typeof x.title==='string' && typeof x.number==='number' && statuses.includes(x.status) && priorities.includes(x.priority))) return initialIssues; return value as Issue[]; } catch { return initialIssues; } }
export function saveIssues(issues:Issue[]) { try { localStorage.setItem(STORAGE_KEY,JSON.stringify(issues)); } catch { /* Storage is optional for private browsing. */ } }
