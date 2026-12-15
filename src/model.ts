export type Status = 'Backlog' | 'Todo' | 'In Progress' | 'Done' | 'Canceled';
export type Priority = 'Urgent' | 'High' | 'Medium' | 'Low' | 'None';
export type Issue = { id: string; number: number; title: string; description: string; status: Status; priority: Priority; assignee: string; project: string; createdAt: string; updatedAt: string };
export const statuses: Status[] = ['Backlog','Todo','In Progress','Done','Canceled'];
export const priorities: Priority[] = ['Urgent','High','Medium','Low','None'];
const now = '2026-12-15T00:00:00.000Z';
export const initialIssues: Issue[] = [
{ id:'demo-1',number:1,title:'Build workspace navigation',description:'Create a responsive sidebar with views and projects.',status:'Done',priority:'High',assignee:'You',project:'Platform',createdAt:now,updatedAt:now },
{ id:'demo-2',number:2,title:'Implement issue creation flow',description:'Add issue form with required title validation.',status:'In Progress',priority:'Urgent',assignee:'You',project:'Platform',createdAt:now,updatedAt:now },
{ id:'demo-3',number:3,title:'Design empty states and keyboard shortcuts',description:'Make the experience accessible and efficient.',status:'Todo',priority:'Medium',assignee:'',project:'Design',createdAt:now,updatedAt:now },
{ id:'demo-4',number:4,title:'Add issue search and filtering',description:'Search across issue IDs, descriptions and titles.',status:'Backlog',priority:'High',assignee:'',project:'Platform',createdAt:now,updatedAt:now },
{ id:'demo-5',number:5,title:'Create responsive dashboard layout',description:'Desktop and mobile navigation.',status:'Todo',priority:'Low',assignee:'You',project:'Design',createdAt:now,updatedAt:now },
{ id:'demo-6',number:6,title:'Prepare demo walkthrough',description:'Present core workflows to hackathon judges.',status:'Backlog',priority:'None',assignee:'',project:'Launch',createdAt:now,updatedAt:now },
];
export const keyFor = (issue: Issue) => 'LIN-' + issue.number;
export function matchesIssue(issue:Issue, query:string){ const q=query.trim().toLowerCase(); return !q || [keyFor(issue),issue.title,issue.description,issue.project,issue.assignee].some(v=>v.toLowerCase().includes(q)); }
export function nextIssueNumber(issues:Issue[]){ return Math.max(0,...issues.map(i=>i.number))+1; }
export function createIssue(issues:Issue[], input:Pick<Issue,'title'|'description'|'status'|'priority'|'assignee'|'project'>):Issue { const timestamp=new Date().toISOString();return {...input,id:globalThis.crypto?.randomUUID?.() ?? timestamp+'-'+Math.random().toString(36).slice(2),number:nextIssueNumber(issues),createdAt:timestamp,updatedAt:timestamp}; }
