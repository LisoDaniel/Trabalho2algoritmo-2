import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

export default function DatabaseTable({ data = [], highlightId }) {
    // Se não houver dados, exibir mensagem
    if (data.length === 0) {
        return (
            <div className="rounded-md border border-border bg-card text-card-foreground shadow-sm p-8 text-center">
                <p className="text-muted-foreground">Digite um ID e clique em "Pesquisar" para ver os dados.</p>
            </div>
        );
    }

    return (
        <div className="rounded-md border border-border bg-card text-card-foreground shadow-sm w-auto inline-block min-w-max">
            <Table>
                <TableHeader>
                    <TableRow className="hover:bg-transparent border-b border-border">
                        <TableHead className="w-[50px] text-muted-foreground whitespace-nowrap">ID</TableHead>
                        <TableHead className="text-muted-foreground whitespace-nowrap">Nome</TableHead>
                        <TableHead className="text-muted-foreground whitespace-nowrap">Email</TableHead>
                        <TableHead className="text-right text-muted-foreground whitespace-nowrap w-[150px]">CPF</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((item) => (
                        <TableRow
                            key={item.id}
                            className={`border-b border-border hover:bg-muted/50 transition-colors ${item.id === parseInt(highlightId) ? 'bg-primary/20 border-l-4 border-l-primary font-bold' : ''
                                }`}
                        >
                            <TableCell className="font-medium whitespace-nowrap">{item.id}</TableCell>
                            <TableCell className="whitespace-nowrap">{item.nome}</TableCell>
                            <TableCell className="whitespace-nowrap">{item.email}</TableCell>
                            <TableCell className="text-right font-mono whitespace-nowrap">{item.cpf}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
