import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Key } from 'lucide-react'; // تأكد من تثبيت lucide-react

const Setting = () => {
  // 1. تحديد شروط التحقق (Validation Schema)
  const validationSchema = Yup.object({
    password: Yup.string().required('Current password is required'),
    newPassword: Yup.string()
      .min(8, 'Password must be at least 8 characters')
      .matches(/[A-Z]/, 'Must contain one uppercase letter')
      .matches(/[a-z]/, 'Must contain one lowercase letter')
      .matches(/[0-9]/, 'Must contain one number')
      .matches(/[@$!%*?&]/, 'Must contain one special character')
      .required('New password is required'),
    rePassword: Yup.string()
      .oneOf([Yup.ref('newPassword')], 'Passwords must match')
      .required('Confirm password is required'),
  });

  // 2. إعداد Formik
  const formik = useFormik({
    initialValues: {
      password: '',
      newPassword: '',
      rePassword: '',
    },
    validationSchema,
    onSubmit: (values) => {
      console.log('Form Data:', values);
      // هنا تضع كود الـ API الخاص بك
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-sm border border-gray-100 p-8">
        
        {/* Header Section */}
        <div className="flex items-start gap-4 mb-8">
          <div className="bg-blue-50 p-3 rounded-full">
            <Key className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 text-left">Change Password</h1>
            <p className="text-gray-500 text-sm">Keep your account secure by using a strong password.</p>
          </div>
        </div>

        {/* Form Section */}
        <form onSubmit={formik.handleSubmit} className="space-y-6">
          
          {/* Current Password */}
          <div className="space-y-2">
            <label className="block font-semibold text-gray-700">Current password</label>
            <input
              name="password"
              type="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              placeholder="Enter current password"
              className={`w-full p-3 bg-gray-50 border ${formik.touched.password && formik.errors.password ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all`}
            />
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.password}</p>
            )}
          </div>

          {/* New Password */}
          <div className="space-y-2">
            <label className="block font-semibold text-gray-700">New password</label>
            <input
              name="newPassword"
              type="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.newPassword}
              placeholder="Enter new password"
              className={`w-full p-3 bg-gray-50 border ${formik.touched.newPassword && formik.errors.newPassword ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all`}
            />
            <p className="text-xs text-gray-400">
              At least 8 characters with uppercase, lowercase, number, and special character.
            </p>
            {formik.touched.newPassword && formik.errors.newPassword && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.newPassword}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <label className="block font-semibold text-gray-700">Confirm new password</label>
            <input
              name="rePassword"
              type="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.rePassword}
              placeholder="Re-enter new password"
              className={`w-full p-3 bg-gray-50 border ${formik.touched.rePassword && formik.errors.rePassword ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all`}
            />
            {formik.touched.rePassword && formik.errors.rePassword && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.rePassword}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-blue-400 hover:bg-blue-500 text-white font-bold rounded-lg transition-colors shadow-sm mt-4 focus:ring-4 focus:ring-blue-200"
          >
            Update password
          </button>
        </form>
      </div>
    </div>
  );
}

export default Setting;