import styles from './style.module.css';

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const categoryStyles = {
  Food: 'food',
  Transport: 'transport',
  Shopping: 'shopping',
  Bills: 'bills',
  Health: 'health',
  Other: 'other',
};

function InvoiceLink({ invoice }) {
  const prepareInvoice = (event) => {
    let objectUrl;
    try {
      const base64 = invoice.data.slice(invoice.data.indexOf(',') + 1);
      const binary = window.atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index += 1) {
        bytes[index] = binary.charCodeAt(index);
      }
      objectUrl = URL.createObjectURL(new Blob([bytes], { type: invoice.type }));
      event.currentTarget.href = objectUrl;
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 5 * 60 * 1000);
    } catch (error) {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      console.error('Unable to open invoice:', error);
      event.preventDefault();
      window.alert('Unable to open this invoice. Please try uploading it again.');
    }
  };

  return (
    <a
      className={styles.invoiceLink}
      href={invoice.data}
      target="_blank"
      rel="noopener noreferrer"
      onClick={prepareInvoice}
    >
      View invoice
    </a>
  );
}

function ExpenseCard({ expense, onEdit, onDelete }) {
  const formattedDate = new Date(`${expense.date}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <article className={styles.card}>
      <div className={styles.categoryIcon} aria-hidden="true">
        {expense.category === 'Food' ? '⌁' :
          expense.category === 'Transport' ? '↗' :
            expense.category === 'Shopping' ? '◇' :
              expense.category === 'Bills' ? '▤' :
                expense.category === 'Health' ? '+' : '•'}
      </div>
      <div className={styles.info}>
        <div className={styles.titleLine}>
          <h3>{expense.title}</h3>
          <span className={styles.mobileAmount}>{currency.format(Number(expense.amount))}</span>
        </div>
        <div className={styles.meta}>
          <span className={`${styles.category} ${styles[categoryStyles[expense.category] || 'other']}`}>
            {expense.category}
          </span>
          <span>{formattedDate}</span>
        </div>
        {expense.description && <p className={styles.description}>{expense.description}</p>}
        {expense.invoice && (
          <InvoiceLink invoice={expense.invoice} />
        )}
      </div>
      <div className={styles.actions}>
        <strong className={styles.amount}>{currency.format(Number(expense.amount))}</strong>
        <div className={styles.buttons}>
          <button type="button" onClick={() => onEdit(expense)} aria-label={`Edit ${expense.title}`}>
            Edit
          </button>
          <button
            type="button"
            className={styles.deleteButton}
            onClick={() => onDelete(expense.id)}
            aria-label={`Delete ${expense.title}`}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default ExpenseCard;
