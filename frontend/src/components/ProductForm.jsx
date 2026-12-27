import { useEffect, useState } from 'react';

const emptyForm = {
  name: '',
  category: 'General',
  description: '',
  price: '',
  image: '',
};

export default function ProductForm({ editingProduct, onSave, onCancel }) {
  const [formData, setFormData] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name || '',
        category: editingProduct.category || 'General',
        description: editingProduct.description || '',
        price:
          editingProduct.price !== undefined
            ? String(editingProduct.price)
            : '',
        image: editingProduct.image || '',
      });
    } else {
      setFormData(emptyForm);
    }

    setImageError(false);
    setSaveError('');
  }, [editingProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === 'image') {
      setImageError(false);
    }

    setSaveError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setSaveError('');

    try {
      await onSave(formData);

      setFormData(emptyForm);
      setImageError(false);
      setSaveError('');
    } catch (error) {
      console.error('Save Error:', error);
      setSaveError(error.message || 'Failed to save product');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/60 p-3 sm:p-5">

      <div className="my-auto flex max-h-[calc(100dvh-24px)] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {editingProduct ? 'Edit Product' : 'Add Product'}
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Enter your product details below.
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="rounded-lg px-3 py-2 text-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Form Content */}
        <form
          id="product-form"
          onSubmit={handleSubmit}
          className="min-h-0 flex-1 overflow-y-auto"
        >
          <div className="space-y-4 px-5 py-5 sm:px-6">

            {/* Error Message */}
            {saveError && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                {saveError}
              </div>
            )}

            {/* Product Name */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                Product Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="e.g. Wireless Headphones"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Product Category */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                Product Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="General">General</option>
                <option value="Electronics">Electronics</option>
                <option value="Clothing">Clothing</option>
                <option value="Footwear">Footwear</option>
                <option value="Accessories">Accessories</option>
                <option value="Home & Kitchen">Home & Kitchen</option>
                <option value="Books">Books</option>
                <option value="Sports">Sports</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={3}
                placeholder="Brief product description..."
                className="w-full resize-y rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Price */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                Price
              </label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                placeholder="0.00"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Image URL */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                Image URL
              </label>

              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <p className="mt-1 text-xs text-slate-400">
                Paste a direct public image URL.
              </p>
            </div>

            {/* Image Preview */}
            {formData.image && (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">

                <p className="mb-2 text-sm font-semibold text-slate-700">
                  Image Preview
                </p>

                {!imageError ? (
                  <img
                    src={formData.image}
                    alt="Product Preview"
                    onError={() => setImageError(true)}
                    className="h-32 w-full rounded-lg bg-white object-contain"
                  />
                ) : (
                  <div className="flex h-24 items-center justify-center rounded-lg bg-red-50 text-sm text-red-600">
                    Unable to load image. Check your URL.
                  </div>
                )}

              </div>
            )}

          </div>
        </form>

        {/* Fixed Footer Buttons */}
        <div className="flex shrink-0 justify-end gap-3 border-t border-slate-200 bg-white px-5 py-4 sm:px-6">

          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            form="product-form"
            disabled={submitting}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting
              ? 'Saving...'
              : editingProduct
                ? 'Update Product'
                : 'Add Product'}
          </button>

        </div>

      </div>
    </div>
  );
}
