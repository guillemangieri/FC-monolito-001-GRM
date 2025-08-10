import Invoice from "../../domain/invoice";
import InvoiceGateway from "../../gateway/invoice.gateway";

export default class FindInvoiceUseCase {

    constructor(private invoiceRepository: InvoiceGateway) {
        this.invoiceRepository = invoiceRepository;
    }

    async execute(id: string): Promise<any> {
        const invoice = await this.invoiceRepository.find(id);
        const total = invoice.items.reduce((acc, item) => acc + item.price, 0); 
        return {
            id: invoice.id,
            name: invoice.name,
            document: invoice.document,
            address: invoice.address,
            items: invoice.items,
            total: invoice.total,
        };
    }
}