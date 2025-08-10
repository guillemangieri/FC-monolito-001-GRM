import AggregateRoot from "../../@shared/domain/entity/aggregate-root.interface";
import BaseEntity from "../../@shared/domain/entity/base.entity";
import Address from "../../@shared/domain/value-object/address";
import Id from "../../@shared/domain/value-object/id.value-object";
import { InvoiceItemEntity } from "./invoice-items";


type InvoiceProps = {
  id?: Id;
  name: string
  document: string
  address: Address
  items: InvoiceItemEntity[]
  createdAt?: Date;
  updatedAt?: Date;
};

export default class Invoice extends BaseEntity implements AggregateRoot {
  private _name: string
  private _document: string
  private _address: Address
  private _items: InvoiceItemEntity[]

  constructor(props: InvoiceProps) {
    super(props.id);
    this._name = props.name
    this._document = props.document
    this._address = props.address
    this._items = props.items
  }
}