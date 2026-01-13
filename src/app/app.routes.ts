import { Routes } from '@angular/router';
import { Login } from './page/auth/login/login';
import { Register } from './page/auth/register/register';
import { ProjectGetAll } from './page/project/project-get-all/project-get-all';
import { ProjectInsert } from './page/project/project-insert/project-insert';
import { ProjectDetail } from './page/project/project-detail/project-detail';
import { ExpenseInsert } from './page/expense/expense-insert/expense-insert';
import { UserList } from './page/user/user-list/user-list';
import { Dashboard } from './page/dashboard/dashboard';
import { authGuard, roleGuard } from './api/auth.guard';


export const routes: Routes = [
	{ path: '', redirectTo: '/login', pathMatch: 'full' },
	{ path: 'login', component: Login },
	{ path: 'register', component: Register },
	
	{ 
		path: 'dashboard', 
		component: Dashboard,
		canActivate: [roleGuard(['ADMINISTRATOR'])]
	},
	{ 
		path: 'projects', 
		component: ProjectGetAll,
		canActivate: [authGuard]
	},
	{ 
		path: 'projects/new', 
		component: ProjectInsert,
		canActivate: [roleGuard(['ADMINISTRATOR'])]
	},
	{ 
		path: 'projects/:id', 
		component: ProjectDetail,
		canActivate: [authGuard]
	},
	{ 
		path: 'expenses/new', 
		component: ExpenseInsert,
		canActivate: [roleGuard(['PROJECT_MANAGER'])]
	},
	{ 
		path: 'users', 
		component: UserList,
		canActivate: [roleGuard(['ADMINISTRATOR'])]
	}
];
