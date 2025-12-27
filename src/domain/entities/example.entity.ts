import { AggregateRoot } from '../core/aggregate-root.base';

export type ExampleProps = {
  id?: string;
  name: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export class Example extends AggregateRoot {
  name: string;

  constructor(props: ExampleProps) {
    super(props);
    this.validate(props);
    this.name = props.name;
  }

  private validate(props: ExampleProps): void {
    if (!props.name) {
      throw new Error('Name is required');
    }
  }

  static create(props: ExampleProps): Example {
    const example = new Example(props);
    return example;
  }

  toJSON(): ExampleProps {
    return {
      id: this.id,
      name: this.name,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
