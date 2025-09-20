/* eslint-disable no-unused-vars */
import Header from './Header';
import Loader from './Loader';
import Cartoverview from '../features/cart/CartOverview';
import { Outlet, useNavigate } from 'react-router-dom';

function AppLayout() {
  const navigation = useNavigate();
  const isLoading = navigation.state === 'loading';
  return (
    <div className="grid h-screen grid-rows-[auto_1fr_auto]">
      {isLoading && <Loader />}

      <Header />
      <div className="overflow-auto">
        <main className="mx-auto max-w-3xl">
          <Outlet />
        </main>
      </div>

      <Cartoverview />
    </div>
  );
}

export default AppLayout;
