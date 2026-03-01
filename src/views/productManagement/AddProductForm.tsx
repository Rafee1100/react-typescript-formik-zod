import { FormikProvider, useFormik } from 'formik';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { useProduct } from './store';
import type { Product } from '../../services/type';

const formSchema = z.object({
  title: z.string().min(1, ' Title mandatory'),
  description: z.string().min(1, ' Description mandatory'),
  price: z.number().min(0, ' Price must be positive'),
  category: z.string().min(1, ' Category mandatory'),
});

const AddProductForm = () => {
  const { createProduct } = useProduct();
  const formik = useFormik({
    initialValues: {
      title: '',
      description: '',
      price: 0,
      category: '',
    },
    onSubmit: async (values: Product) => {
      createProduct(values);
    },
    validationSchema: toFormikValidationSchema(formSchema),
  });

  const {
    errors,
    values,
    handleChange,
    handleBlur,
    handleSubmit,
    isSubmitting,
    touched,
  } = formik;
  return (
    <FormikProvider value={formik}>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title</label>
          <input
            name="title"
            type="text"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>
        {touched.title && errors.title && <div>{errors.title}</div>}
        <div>
          <label>Description</label>
          <textarea
            name="description"
            value={values.description}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>
        {touched.description && errors.description && (
          <div>{errors.description}</div>
        )}

        <div>
          <label>Price</label>
          <input
            name="price"
            type="number"
            value={values.price}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>
        {touched.price && errors.price && <div>{errors.price}</div>}
        <div>
          <label>Category</label>
          <input
            name="category"
            value={values.category}
            onChange={handleChange}
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting || Object.keys(errors).length > 0}
        >
          Add
        </button>
      </form>
    </FormikProvider>
  );
};

export default AddProductForm;
