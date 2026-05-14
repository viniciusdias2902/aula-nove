interface DisplayProps {
    count: number;
}


export function Display({count}: DisplayProps) {
    return (
        <div>
            <p>Total: {count}</p>
            {count === 0 && <p>Seja o primeiro a curtir</p>}
            {count > 0 && count < 10 && <p>Tá indo bem...</p>}
            {count >=10 && <p>Está bombando</p>}
        </div>
    )
}