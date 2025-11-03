    export default function useCurrencify(amount: number) {
        const posNegSymbol = amount < 0 ? '-' : amount > 0 ? '+' : '',
            currencySymbol = '$',
            amountPositive = Math.abs(amount),
            amountFormatted = amountPositive.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
                roundingMode: 'halfCeil',
            });

        return `${posNegSymbol} ${currencySymbol} ${amountFormatted}`;
    }