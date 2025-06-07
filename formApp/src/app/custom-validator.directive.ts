import {Directive, input} from '@angular/core';
import {
  AbstractControl,
  NG_VALIDATORS,
  ValidationErrors,
  Validator,
  ValidatorFn,
} from '@angular/forms';

/** An actor's name can't match the given regular expression */
export function forbiddenNameValidator(nameRe: RegExp): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const forbidden = nameRe.test(control.value);
    return forbidden ? {forbiddenName: {value: control.value}} : null;
  };
}

@Directive({
  selector: '[appForbiddenName]',
  // providers: [{provide: NG_VALIDATORS, useExisting: ForbiddenValidatorDirective, multi: true}],
  standalone: false
})
export class ForbiddenValidatorDirective implements Validator {
  
  forbiddenName = input<string>('', {alias: 'appForbiddenName'});
  validate(control: AbstractControl): ValidationErrors | null {
    console.log('J y uis');
    return this.forbiddenName
      ? forbiddenNameValidator(new RegExp(this.forbiddenName(), 'i'))(control)
      : null;
  }
}

export function phoneValidator(regexp: RegExp): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
    const allowedPhone = regexp.test(control.value);
    return allowedPhone ? {phoneFormatNotAllowed: {value: control.value}} : null;
  };
}

@Directive({
  selector: '[phoneValidator]',
  providers: [{provide: NG_VALIDATORS, useExisting: PhoneValidatorDirective, multi: true}],
  standalone: false
})
export class PhoneValidatorDirective implements Validator {
  allowedPhone = input<string>('', {alias: 'phoneValidator'});
  validate(control: AbstractControl): ValidationErrors | null {
    return this.allowedPhone
      ? phoneValidator(new RegExp(this.allowedPhone(), 'i'))(control)
      : null;
  }
}