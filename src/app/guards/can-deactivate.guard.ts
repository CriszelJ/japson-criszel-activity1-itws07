import { CanDeactivateFn} from '@angular/router';
import { inject } from '@angular/core';
import { authGuard} from './auth-guard';


export interface CanComponentDeactivate {
    hasUnsavedChanges: () => boolean;
}

export const canDeactivateGuard: CanDeactivateFn<CanComponentDeactivate> = (component) => {
    if (component.hasUnsavedChanges && component.hasUnsavedChanges()) {
        return confirm('You have unsaved changes! Do you really wants to leave?');
    }
    return true;
};