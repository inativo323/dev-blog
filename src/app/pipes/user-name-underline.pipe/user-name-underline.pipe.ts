import { Pipe, PipeTransform } from '@angular/core';
import { TypePontuationUserName } from './user-name-underline.model';

@Pipe({
  name: 'userNameUnderline'
})
export class UserNameUnderlinePipe implements PipeTransform {

  transform(value?: string, pontuation?: TypePontuationUserName): any {
    
    return '@' + value?.split(' ').join(pontuation ?? '_');
  }

}
