import { RouteReuseStrategy, ActivatedRouteSnapshot, DetachedRouteHandle } from '@angular/router';

export class CustomRouteReuseStrategy implements RouteReuseStrategy {
  private handlers: { [key: string]: DetachedRouteHandle } = {};

  shouldDetach(route: ActivatedRouteSnapshot): boolean {
    // Only detach the HomeComponent
    return route.routeConfig?.component?.name === 'HomeComponent';
  }

  store(route: ActivatedRouteSnapshot, handle: DetachedRouteHandle): void {
    if (route.routeConfig?.component?.name === 'HomeComponent') {
      this.handlers[route.routeConfig.path as string] = handle;
    }
  }

  shouldAttach(route: ActivatedRouteSnapshot): boolean {
    // Check if the route is the homepage and if we have a stored handle
    return route.routeConfig?.component?.name === 'HomeComponent' && !!this.handlers[route.routeConfig.path as string];
  }

  retrieve(route: ActivatedRouteSnapshot): DetachedRouteHandle | null {
    if (!route.routeConfig) {
      return null;
    }
    return this.handlers[route.routeConfig.path as string] || null;
  }

  shouldReuseRoute(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
    return future.routeConfig === curr.routeConfig;
  }
}