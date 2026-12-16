import { ToastProgrammatic as Toast } from 'buefy';

export class ErrorService {
  constructor() {}
  
  reportError(operationDescription: string, error: Error) {
    Toast.open({
      type: 'is-danger',
      message: `Error ${operationDescription}: ${error.message}`,
      duration: 5000
    });
  }
}
