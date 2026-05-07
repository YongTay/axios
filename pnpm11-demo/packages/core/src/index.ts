import { formatDate, capitalize, pluralize } from '@pnpm11-demo/utils';

export class DemoCore {
  private name: string;

  constructor(name: string) {
    this.name = capitalize(name);
  }

  getMessage(): string {
    const today = formatDate(new Date());
    const items = pluralize('item', 5);
    return `Hello, ${this.name}! Today is ${today}. You have ${items}.`;
  }

  greet(): void {
    console.log(this.getMessage());
  }
}

export { formatDate, capitalize, pluralize };
