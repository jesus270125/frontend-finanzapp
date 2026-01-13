import { HttpInterceptorFn } from '@angular/common/http';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('finanzapp_token');
  
  // No agregar token a las peticiones de login
  if (req.url.includes('/auth/login')) {
    return next(req);
  }
  
  // Agregar token si existe
  if (token) {
    const cloned = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
    return next(cloned);
  }
  
  return next(req);
};
