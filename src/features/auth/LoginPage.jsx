import logo from '../../assets/logoWhite.png';
import loginIcons from '../../assets/loginIcons.png';
import { CiMail } from 'react-icons/ci';
import { IoMdEye, IoMdEyeOff, IoMdLock } from 'react-icons/io';
import { useState } from 'react';

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');

  return (
    <section className='grid grid-cols-2'>
      <div className='flex flex-col justify-center items-center'>
        <h2 className='font-medium text-3xl mb-8'>Sign In</h2>
        <form className='flex flex-col w-full px-8 gap-2'>
          <label htmlFor='email' className='font-medium'>
            Email
          </label>
          <div
            className='flex items-center border border-stroke rounded-lg overflow-hidden bg-white
                focus-within:ring-2 focus-within:ring-primary
                focus-within:border-primary'
          >
            <div className='flex items-center justify-center px-4 py-3 bg-primary/30 border-r border-stroke'>
              <CiMail className='text-primary text-2xl' />
            </div>

            <input
              id='email'
              type='email'
              placeholder='mohamed2@gmail.com'
              className='flex-1 px-4 py-3 outline-none placeholder:text-description text-text bg-transparent'
            />
          </div>
          <label htmlFor='password' className='font-medium'>
            Password
          </label>
          <div
            className='flex items-center border border-stroke rounded-lg overflow-hidden bg-white
                focus-within:ring-2 focus-within:ring-primary
                focus-within:border-primary'
          >
            <div className='flex items-center justify-center px-4 py-3 bg-primary/30 border-r border-stroke'>
              <IoMdLock className='text-primary text-2xl' />
            </div>

            <input
              id='password'
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder='************'
              className='flex-1 px-4 py-3 outline-none placeholder:text-description text-text bg-transparent'
            />
            {password.length > 0 && (
              <button
                type='button'
                onClick={() => setShowPassword((show) => !show)}
                className='px-4 text-description hover:text-primary transition-colors'
              >
                {showPassword ? (
                  <IoMdEye className='text-xl' />
                ) : (
                  <IoMdEyeOff className='text-xl' />
                )}
              </button>
            )}
          </div>
          <div className='flex justify-between items-center mt-3'>
            <div className='flex items-center gap-2'>
              <input
                id='remember'
                type='checkbox'
                className='w-4 h-4 accent-icon'
              />
              <label htmlFor='remember'>Remember me</label>
            </div>
            <a href='' className='text-blue text-[12px]'>
              Forget Password?
            </a>
          </div>
          <input
            type='submit'
            className='bg-linear-to-l from-primary to-primary-2 p-2 rounded-lg mt-6 text-white cursor-pointer'
            value='Sign In'
          />
        </form>
        <p className='text-[18px] font-medium mt-6'>OR</p>
        <p className=''>
          Don't have an account?{' '}
          <a href='' className='text-primary font-medium text-[16px]'>
            Sign up
          </a>
        </p>
      </div>
      <div className='min-h-screen flex items-center justify-center p-1.5'>
        <section className='relative overflow-hidden bg-primary rounded-2xl min-h-[calc(100vh-12px)] w-full flex flex-col justify-center'>
          <svg
            className='absolute inset-0 w-full h-full pointer-events-none'
            viewBox='0 0 720 1008'
            preserveAspectRatio='none'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              d='M591 835C609.617 819.243 597.659 818.944 651.5 819.5C705.341 820.056 790 764 790 764V1034H520C520 1034 569.504 991.49 581.5 934.507C593.496 877.524 572.383 850.757 591 835Z'
              fill='#FFFCF7'
              fillOpacity='0.5'
            />
            <path
              d='M-127 164.407C-127 136.616 -92.5442 120.499 -68.6279 134.654C-44.7327 148.797 -16.8998 161 8 161C32.8998 161 60.7328 148.797 84.6279 134.654C108.544 120.499 143 136.616 143 164.407V268.884C143 299.337 100.891 315.306 76.1273 297.582C54.8908 282.382 30.9506 270.5 8 270.5C-14.9506 270.5 -38.8908 282.382 -60.1272 297.582C-84.8908 315.306 -127 299.337 -127 268.884V164.407Z'
              fill='#FFFCF7'
              fillOpacity='0.5'
            />
            <path
              d='M0 900.331C0 874.468 29.7893 858.342 53.037 869.676C78.4554 882.068 108.961 893.5 135 893.5C161.039 893.5 191.545 882.068 216.963 869.676C240.211 858.342 270 874.468 270 900.331V1077C270 1094.67 255.673 1109 238 1109H32C14.3269 1109 0 1094.67 0 1077V900.331Z'
              fill='#FFFCF7'
              fillOpacity='0.5'
            />
            <path
              d='M590.588 -97.8724C587.801 -117.381 602.869 -135 622.576 -135H823C840.673 -135 855 -120.673 855 -103V94.0702C855 114.871 835.491 130.217 815.204 125.621C766.176 114.512 686.642 98.0872 664.5 102.957C659.843 103.981 654.9 105.364 649.847 106.982C623.634 115.375 594.356 92.8166 598.491 65.6055C600.352 53.3566 601.851 41.0894 602.5 30.3109C604.114 3.51395 596.297 -57.912 590.588 -97.8724Z'
              fill='#FFFCF7'
              fillOpacity='0.5'
            />
          </svg>
          <div className='relative z-10 flex flex-col items-center'>
            <img src={logo} className='w-20 md:w-28 lg:w-36' alt='logo' />
            <div className='text-center mt-12 mb-8'>
              <h2 className='text-white text-3xl mb-2'>
                Welcome Back To Mfitly
              </h2>
              <p className='text-xl text-[#DFDFDF] max-w-xs'>
                We Are an Environment that Help Local Brands To Buy
              </p>
            </div>
            <img
              src={loginIcons}
              className='w-48 md:w-68 lg:w-86'
              alt='icons'
            />
          </div>
        </section>
      </div>
    </section>
  );
}

export default LoginPage;
