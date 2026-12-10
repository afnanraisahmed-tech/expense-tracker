import { useState } from 'react';
import styles from './style.module.css';

const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Other'];
const MAX_INVOICE_SIZE = 2 * 1024 * 1024;

function getToday() {
  const today = new Date();
  const offset = today.getTimezoneOffset();
  return new Date(today.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

function ExpenseForm({ expense, onSaveExpense, onCancelEdit }) {
  const [title, setTitle] = useState(expense?.title || '');
  const [amount, setAmount] = useState(expense?.amount ?? '');
  const [category, setCategory] = useState(expense?.category || '');
  const [date, setDate] = useState(expense?.date || getToday());
  const [description, setDescription] = useState(expense?.description || '');
  const [invoice, setInvoice] = useState(expense?.invoice || null);
  const [uploadError, setUploadError] = useState('');

  const handleInvoiceChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    setUploadError('');

    if (!file) return;
    if (!(file.type === 'application/pdf' || file.type.startsWith('image/'))) {
      setUploadError('Choose a PDF or image file.');
      return;
    }
    if (file.size > MAX_INVOICE_SIZE) {
      setUploadError('The invoice must be smaller than 2 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setUploadError('Unable to read this invoice. Please try another file.');
        return;
      }
      setInvoice({
        name: file.name,
        type: file.type,
        data: reader.result,
      });
    };
    reader.onerror = () => {
      setUploadError('Unable to read this invoice. Please try another file.');
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newExpense = {
      id: expense?.id ?? (globalThis.crypto?.randomUUID?.() || String(Date.now())),
      title: title.trim(),
      amount: Number(amount),
      category,
      date,
      description: description.trim(),
      invoice,
    };
    onSaveExpense(newExpense);
    setTitle('');
    setAmount('');
    setCategory('');
    setDate(getToday());
    setDescription('');
    setInvoice(null);
    setUploadError('');
  };

  return (
    <section className={styles.formCard} id="expense-form">
      <div className={styles.heading}>
        <h1>{expense ? 'Edit expense' : 'New expense'}</h1>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formLayout}>
          <div className={styles.fieldColumn}>
            <div className={styles.field}>
              <label htmlFor="expense-title">Subject <span aria-hidden="true">*</span></label>
              <input
                id="expense-title"
                type="text"
                placeholder="e.g. Weekly groceries"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={70}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="expense-date">Date <span aria-hidden="true">*</span></label>
              <input
                id="expense-date"
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="expense-amount">Total <span aria-hidden="true">*</span></label>
              <div className={styles.amountInput}>
                <span aria-hidden="true">$</span>
                <input
                  id="expense-amount"
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  min="0.01"
                  step="0.01"
                  required
                />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="expense-category">Category <span aria-hidden="true">*</span></label>
              <select
                id="expense-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                required
              >
                <option value="" disabled>Select a category</option>
                {categories.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>

            <div className={`${styles.field} ${styles.descriptionField}`}>
              <label htmlFor="expense-description">
                Description <span className={styles.optional}>Optional</span>
              </label>
              <textarea
                id="expense-description"
                placeholder="Add a note about this expense"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows={3}
                maxLength={240}
              />
            </div>
          </div>

          <div className={styles.invoicePanel}>
            {invoice ? (
              <div className={styles.invoicePreview}>
                {invoice.type.startsWith('image/') ? (
                  <img src={invoice.data} alt={`Preview of ${invoice.name}`} />
                ) : (
                  <span className={styles.pdfIcon} aria-hidden="true">PDF</span>
                )}
                <a href={invoice.data} target="_blank" rel="noreferrer" className={styles.invoiceName}>
                  {invoice.name}
                </a>
                <button
                  type="button"
                  className={styles.removeInvoice}
                  onClick={() => setInvoice(null)}
                >
                  Remove invoice
                </button>
              </div>
            ) : (
              <label className={styles.uploadLabel} htmlFor="invoice-upload">
                <input
                  id="invoice-upload"
                  className={styles.fileInput}
                  type="file"
                  accept="application/pdf,image/*"
                  onChange={handleInvoiceChange}
                />
                <span className={styles.invoicePlus} aria-hidden="true">+</span>
                <span className={styles.uploadTitle}>Upload an invoice</span>
                <span className={styles.invoiceNote}>PDF or image, up to 2 MB</span>
              </label>
            )}
          </div>
        </div>

        {uploadError && <p className={styles.uploadError} role="alert">{uploadError}</p>}

        <div className={styles.actions}>
          {expense && (
            <button type="button" className={styles.cancelButton} onClick={onCancelEdit}>
              Cancel
            </button>
          )}
          <button type="submit" className={styles.submitButton}>
            {expense ? 'Save changes' : 'Save'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default ExpenseForm;
