const host = window.location.hostname;

const fallbackHost = 'localhost';
const baseHost = host && host !== 'undefined' ? host : fallbackHost;
const navbars = {
	Admin: `<nav class="navbar navbar-expand-lg bg-light text-uppercase fs-6 p-3 border-bottom align-items-center" id="mainHome">
              <div class="container-fluid">
      <div class="row justify-content-between align-items-center w-100">

        <div class="col-auto">
          <a class="navbar-brand text-white" href="../index.html">
            <svg width="112" height="45" viewBox="0 0 112 45" xmlns="http://www.w3.org/2000/svg" fill="#111">
              <path
                d="M2.51367 34.9297C2.58398 34.6836 2.64844 34.3789 2.70703 34.0156C2.77734 33.6523 2.83594 33.2012 2.88281 32.6621C2.92969 32.123 2.96484 31.4844 2.98828 30.7461C3.01172 29.9961 3.02344 29.123 3.02344 28.127V16.6836C3.02344 15.6875 3.01172 14.8203 2.98828 14.082C2.96484 13.332 2.92969 12.6875 2.88281 12.1484C2.83594 11.5977 2.77734 11.1406 2.70703 10.7773C2.64844 10.4141 2.58398 10.1094 2.51367 9.86328V9.79297H6.73242V9.86328C6.66211 10.1094 6.5918 10.4141 6.52148 10.7773C6.46289 11.1406 6.41016 11.5977 6.36328 12.1484C6.32812 12.6875 6.29297 13.332 6.25781 14.082C6.23438 14.8203 6.22266 15.6875 6.22266 16.6836V20.6035L16.4883 12.2188C17.6367 11.2813 18.2109 10.4727 18.2109 9.79297H23.1504V9.86328C22.459 10.0273 21.7559 10.3437 21.041 10.8125C20.3379 11.2695 19.5879 11.832 18.791 12.5L9.7207 20.0938L20.6367 32.082C21.0938 32.5508 21.4805 32.9434 21.7969 33.2598C22.125 33.5645 22.4121 33.8223 22.6582 34.0332C22.9043 34.2324 23.127 34.4023 23.3262 34.543C23.5371 34.6719 23.7539 34.8008 23.9766 34.9297V35H18.8262C18.7793 34.8945 18.6973 34.7598 18.5801 34.5957C18.4746 34.4316 18.3457 34.2617 18.1934 34.0859C18.0527 33.9102 17.8945 33.7285 17.7188 33.541C17.5547 33.3535 17.3965 33.1777 17.2441 33.0137L6.22266 20.9199V28.127C6.22266 29.123 6.23438 29.9961 6.25781 30.7461C6.29297 31.4844 6.32812 32.123 6.36328 32.6621C6.41016 33.2012 6.46289 33.6523 6.52148 34.0156C6.5918 34.3789 6.66211 34.6836 6.73242 34.9297V35H2.51367V34.9297ZM45.3846 35V34.9297C45.408 34.8711 45.4256 34.7832 45.4373 34.666C45.4491 34.5488 45.4549 34.4434 45.4549 34.3496C45.4549 33.9863 45.4022 33.5879 45.2967 33.1543C45.203 32.709 45.0155 32.1582 44.7342 31.502L42.6073 26.7207C41.951 26.6973 41.078 26.6855 39.9881 26.6855C38.8983 26.6855 37.7205 26.6855 36.4549 26.6855C35.5291 26.6855 34.6327 26.6855 33.7655 26.6855C32.91 26.6855 32.1366 26.6973 31.4452 26.7207L29.4237 31.3613C29.2479 31.7949 29.0604 32.2695 28.8612 32.7852C28.662 33.3008 28.5623 33.8223 28.5623 34.3496C28.5623 34.502 28.5741 34.6309 28.5975 34.7363C28.6209 34.8301 28.6444 34.8945 28.6678 34.9297V35H25.0819V34.9297C25.2928 34.707 25.5565 34.3145 25.8729 33.752C26.1893 33.1777 26.535 32.4629 26.91 31.6074L36.9823 9.26562H38.3885L47.9334 30.7461C48.1561 31.25 48.3846 31.7422 48.619 32.2227C48.8651 32.6914 49.0936 33.1133 49.3045 33.4883C49.5155 33.8633 49.703 34.1797 49.867 34.4375C50.0311 34.6953 50.1424 34.8594 50.201 34.9297V35H45.3846ZM33.994 25.1738C34.6737 25.1738 35.3709 25.1738 36.0858 25.1738C36.8006 25.1621 37.4979 25.1562 38.1776 25.1562C38.869 25.1445 39.5311 25.1387 40.1639 25.1387C40.7967 25.127 41.3709 25.1152 41.8866 25.1035L36.9471 13.9414L32.0955 25.1738H33.994ZM54.6989 34.9297C54.7692 34.6836 54.8337 34.3789 54.8923 34.0156C54.9509 33.6523 55.0036 33.2012 55.0505 32.6621C55.0973 32.123 55.1325 31.4844 55.1559 30.7461C55.1794 29.9961 55.1911 29.123 55.1911 28.127V16.6836C55.1911 15.6875 55.1794 14.8203 55.1559 14.082C55.1325 13.332 55.0973 12.6875 55.0505 12.1484C55.0036 11.5977 54.9509 11.1406 54.8923 10.7773C54.8337 10.4141 54.7692 10.1094 54.6989 9.86328V9.79297H58.9001V9.86328C58.8298 10.1094 58.7595 10.4141 58.6891 10.7773C58.6305 11.1406 58.5778 11.5977 58.5309 12.1484C58.4958 12.6875 58.4606 13.332 58.4255 14.082C58.402 14.8203 58.3903 15.6875 58.3903 16.6836V28.127C58.3903 29.123 58.402 29.9961 58.4255 30.7461C58.4606 31.4844 58.4958 32.123 58.5309 32.6621C58.5778 33.2012 58.6305 33.6523 58.6891 34.0156C58.7595 34.3789 58.8298 34.6836 58.9001 34.9297V35H54.6989V34.9297ZM69.9722 28.127C69.9722 29.123 69.9839 29.9961 70.0073 30.7461C70.0425 31.4844 70.0777 32.123 70.1128 32.6621C70.1597 33.2012 70.2124 33.6523 70.271 34.0156C70.3413 34.3789 70.4116 34.6836 70.482 34.9297V35H66.2632V34.9297C66.3335 34.6836 66.398 34.3789 66.4566 34.0156C66.5269 33.6523 66.5796 33.2012 66.6148 32.6621C66.6616 32.123 66.6968 31.4844 66.7202 30.7461C66.7554 30.0078 66.773 29.1348 66.773 28.127V16.6836C66.773 15.6875 66.7554 14.8203 66.7202 14.082C66.6968 13.332 66.6616 12.6875 66.6148 12.1484C66.5796 11.6094 66.5269 11.1582 66.4566 10.7949C66.398 10.4199 66.3335 10.1094 66.2632 9.86328V9.79297L67.0015 9.86328C67.2241 9.88672 67.4702 9.9043 67.7398 9.91602C68.021 9.91602 68.3081 9.91602 68.6011 9.91602C69.0581 9.91602 69.6734 9.86328 70.4468 9.75781C71.232 9.64062 72.228 9.58203 73.4351 9.58203C74.5601 9.58203 75.5972 9.73438 76.5464 10.0391C77.5073 10.3437 78.3394 10.7891 79.0425 11.375C79.7456 11.9609 80.2905 12.6816 80.6773 13.5371C81.0757 14.3809 81.2749 15.3418 81.2749 16.4199C81.2749 17.2637 81.1636 18.0488 80.9409 18.7754C80.73 19.4902 80.4253 20.1406 80.0269 20.7266C79.6402 21.3125 79.1714 21.834 78.6206 22.291C78.0698 22.7363 77.4546 23.1113 76.7749 23.416L82.9448 32.082C83.2495 32.5156 83.5308 32.8906 83.7886 33.207C84.0581 33.5234 84.3101 33.7988 84.5445 34.0332C84.7905 34.2559 85.0249 34.4434 85.2476 34.5957C85.4702 34.7363 85.6987 34.8477 85.9331 34.9297V35H80.853C80.8179 34.7773 80.7007 34.4844 80.5015 34.1211C80.314 33.7461 80.0913 33.377 79.8335 33.0137L73.6109 24.2422C73.3413 24.2656 73.0718 24.2891 72.8023 24.3125C72.5327 24.3242 72.2573 24.3301 71.9761 24.3301C71.648 24.3301 71.314 24.3184 70.9741 24.2949C70.646 24.2715 70.312 24.2305 69.9722 24.1719V28.127ZM69.9722 22.8008C70.2886 22.8711 70.6109 22.9238 70.939 22.959C71.2671 22.9824 71.5835 22.9941 71.8882 22.9941C72.7671 22.9941 73.5698 22.8652 74.2964 22.6074C75.023 22.3379 75.6382 21.9336 76.1421 21.3945C76.6577 20.8555 77.0562 20.1875 77.3374 19.3906C77.6187 18.582 77.7593 17.6387 77.7593 16.5605C77.7593 15.6816 77.6597 14.8848 77.4605 14.1699C77.2612 13.4551 76.9624 12.8516 76.564 12.3594C76.1773 11.8555 75.6851 11.4687 75.0874 11.1992C74.4898 10.918 73.7925 10.7773 72.9956 10.7773C72.187 10.7773 71.5425 10.8184 71.062 10.9004C70.5816 10.9824 70.2183 11.0703 69.9722 11.1641V22.8008ZM107.13 35V34.9297C107.154 34.8711 107.171 34.7832 107.183 34.666C107.195 34.5488 107.201 34.4434 107.201 34.3496C107.201 33.9863 107.148 33.5879 107.042 33.1543C106.949 32.709 106.761 32.1582 106.48 31.502L104.353 26.7207C103.697 26.6973 102.824 26.6855 101.734 26.6855C100.644 26.6855 99.4662 26.6855 98.2005 26.6855C97.2748 26.6855 96.3783 26.6855 95.5111 26.6855C94.6556 26.6855 93.8822 26.6973 93.1908 26.7207L91.1693 31.3613C90.9935 31.7949 90.806 32.2695 90.6068 32.7852C90.4076 33.3008 90.308 33.8223 90.308 34.3496C90.308 34.502 90.3197 34.6309 90.3431 34.7363C90.3666 34.8301 90.39 34.8945 90.4134 34.9297V35H86.8275V34.9297C87.0384 34.707 87.3021 34.3145 87.6185 33.752C87.9349 33.1777 88.2806 32.4629 88.6556 31.6074L98.7279 9.26562H100.134L109.679 30.7461C109.902 31.25 110.13 31.7422 110.365 32.2227C110.611 32.6914 110.839 33.1133 111.05 33.4883C111.261 33.8633 111.449 34.1797 111.613 34.4375C111.777 34.6953 111.888 34.8594 111.947 34.9297V35H107.13ZM95.7396 25.1738C96.4193 25.1738 97.1166 25.1738 97.8314 25.1738C98.5462 25.1621 99.2435 25.1562 99.9232 25.1562C100.615 25.1445 101.277 25.1387 101.91 25.1387C102.542 25.127 103.117 25.1152 103.632 25.1035L98.6927 13.9414L93.8412 25.1738H95.7396Z" />
            </svg>
          </a>
        </div>
        <div class="col-auto">
          <button class="navbar-toggler d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>

          <div class="offcanvas offcanvas-end" tabindex="-1" id="offcanvasNavbar"
            aria-labelledby="offcanvasNavbarLabel">
            <div class="offcanvas-header">
              <h5 class="offcanvas-title" id="offcanvasNavbarLabel">Menu</h5>
              <button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas"
                aria-label="Close"></button>
            </div>

            <div class="offcanvas-body">
              <ul class="navbar-nav justify-content-end flex-grow-1 gap-1 gap-md-5 pe-3">
                  <li class="nav-item">
                    <a class="nav-link" href="index.html">Home</a>
                  </li>

                <li class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle" href="#" id="dropdownShop" data-bs-toggle="dropdown"
                    aria-haspopup="true" aria-expanded="false">Items</a>
                  <ul class="dropdown-menu list-unstyled" aria-labelledby="dropdownShop">
                    <li>
                      <a href="admin/additem.html" class="dropdown-item item-anchor">Add Item</a>
                    </li>  
                    <li>
                      <a href="admin/adminshop.html" class="dropdown-item item-anchor">Edit</a>
                    </li>
                    <li>
                      <a href="admin/addcollection.html" class="dropdown-item item-anchor">Add Collection</a>
                    </li>
                  </ul>
                </li>
                <li class="nav-item dropdown">
                  <a class="nav-link" href="admin/ordermanagement.html">Orders</a>
                </li>
                <li class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle active" href="#" id="dropdownPages" data-bs-toggle="dropdown"
                    aria-haspopup="true" aria-expanded="false">Account</a>
                  <ul class="dropdown-menu list-unstyled" aria-labelledby="dropdownPages">
                    <li>
                      <a href="passwordreset.html" class="dropdown-item item-anchor">Reset Password</a>
                    </li>
                    <li>
                      <a href="update.html" class="dropdown-item item-anchor">Update Info</a>
                    </li>
                    <li>
                      <a href="cart.html" class="dropdown-item item-anchor">My Cart</a>
                    </li>
                    <li>
                      <a href="wishlist.html" class="dropdown-item item-anchor">My Wishlist</a>
                    </li>
                    <li>
                      <a href="shop.html" class="dropdown-item item-anchor">Shop</a>
                    </li>
                    <li>
                      <a onclick="logout();return false;" class="dropdown-item item-anchor">Log out</a>
                    </li>
                  </ul>
                </li>
                <li class="nav-item">
                  <a class="nav-link" href="index.html#footer">Contact</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div class="col-3 col-lg-auto">
          <ul class="list-unstyled d-flex m-0">
            <li class="d-none d-lg-block">
              <a href="admin/chart.html" class="text-uppercase mx-3">DashBoard</a>
            </li>
            <li class="mx-2 d-block d-lg-none">
              <a href="/admin/chart.html" class="dashboard-button text-dark" title="Admin Dashboard" aria-label="Dashboard">
              <svg width="24" height="24" viewBox="0 0 16 16">
              <use xlink:href="#dashboard"></use>
              </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
    </nav>`,
	Guest: `<nav class="navbar navbar-expand-lg bg-light text-uppercase fs-6 p-3 border-bottom align-items-center" id="mainHome">
    <div class="container-fluid">
      <div class="row justify-content-between align-items-center w-100">
        <div class="col-auto">
          <a class="navbar-brand text-white" href="index.html">
            <svg width="112" height="45" viewBox="0 0 112 45" xmlns="http://www.w3.org/2000/svg" fill="#111">
              <path
                d="M2.51367 34.9297C2.58398 34.6836 2.64844 34.3789 2.70703 34.0156C2.77734 33.6523 2.83594 33.2012 2.88281 32.6621C2.92969 32.123 2.96484 31.4844 2.98828 30.7461C3.01172 29.9961 3.02344 29.123 3.02344 28.127V16.6836C3.02344 15.6875 3.01172 14.8203 2.98828 14.082C2.96484 13.332 2.92969 12.6875 2.88281 12.1484C2.83594 11.5977 2.77734 11.1406 2.70703 10.7773C2.64844 10.4141 2.58398 10.1094 2.51367 9.86328V9.79297H6.73242V9.86328C6.66211 10.1094 6.5918 10.4141 6.52148 10.7773C6.46289 11.1406 6.41016 11.5977 6.36328 12.1484C6.32812 12.6875 6.29297 13.332 6.25781 14.082C6.23438 14.8203 6.22266 15.6875 6.22266 16.6836V20.6035L16.4883 12.2188C17.6367 11.2813 18.2109 10.4727 18.2109 9.79297H23.1504V9.86328C22.459 10.0273 21.7559 10.3437 21.041 10.8125C20.3379 11.2695 19.5879 11.832 18.791 12.5L9.7207 20.0938L20.6367 32.082C21.0938 32.5508 21.4805 32.9434 21.7969 33.2598C22.125 33.5645 22.4121 33.8223 22.6582 34.0332C22.9043 34.2324 23.127 34.4023 23.3262 34.543C23.5371 34.6719 23.7539 34.8008 23.9766 34.9297V35H18.8262C18.7793 34.8945 18.6973 34.7598 18.5801 34.5957C18.4746 34.4316 18.3457 34.2617 18.1934 34.0859C18.0527 33.9102 17.8945 33.7285 17.7188 33.541C17.5547 33.3535 17.3965 33.1777 17.2441 33.0137L6.22266 20.9199V28.127C6.22266 29.123 6.23438 29.9961 6.25781 30.7461C6.29297 31.4844 6.32812 32.123 6.36328 32.6621C6.41016 33.2012 6.46289 33.6523 6.52148 34.0156C6.5918 34.3789 6.66211 34.6836 6.73242 34.9297V35H2.51367V34.9297ZM45.3846 35V34.9297C45.408 34.8711 45.4256 34.7832 45.4373 34.666C45.4491 34.5488 45.4549 34.4434 45.4549 34.3496C45.4549 33.9863 45.4022 33.5879 45.2967 33.1543C45.203 32.709 45.0155 32.1582 44.7342 31.502L42.6073 26.7207C41.951 26.6973 41.078 26.6855 39.9881 26.6855C38.8983 26.6855 37.7205 26.6855 36.4549 26.6855C35.5291 26.6855 34.6327 26.6855 33.7655 26.6855C32.91 26.6855 32.1366 26.6973 31.4452 26.7207L29.4237 31.3613C29.2479 31.7949 29.0604 32.2695 28.8612 32.7852C28.662 33.3008 28.5623 33.8223 28.5623 34.3496C28.5623 34.502 28.5741 34.6309 28.5975 34.7363C28.6209 34.8301 28.6444 34.8945 28.6678 34.9297V35H25.0819V34.9297C25.2928 34.707 25.5565 34.3145 25.8729 33.752C26.1893 33.1777 26.535 32.4629 26.91 31.6074L36.9823 9.26562H38.3885L47.9334 30.7461C48.1561 31.25 48.3846 31.7422 48.619 32.2227C48.8651 32.6914 49.0936 33.1133 49.3045 33.4883C49.5155 33.8633 49.703 34.1797 49.867 34.4375C50.0311 34.6953 50.1424 34.8594 50.201 34.9297V35H45.3846ZM33.994 25.1738C34.6737 25.1738 35.3709 25.1738 36.0858 25.1738C36.8006 25.1621 37.4979 25.1562 38.1776 25.1562C38.869 25.1445 39.5311 25.1387 40.1639 25.1387C40.7967 25.127 41.3709 25.1152 41.8866 25.1035L36.9471 13.9414L32.0955 25.1738H33.994ZM54.6989 34.9297C54.7692 34.6836 54.8337 34.3789 54.8923 34.0156C54.9509 33.6523 55.0036 33.2012 55.0505 32.6621C55.0973 32.123 55.1325 31.4844 55.1559 30.7461C55.1794 29.9961 55.1911 29.123 55.1911 28.127V16.6836C55.1911 15.6875 55.1794 14.8203 55.1559 14.082C55.1325 13.332 55.0973 12.6875 55.0505 12.1484C55.0036 11.5977 54.9509 11.1406 54.8923 10.7773C54.8337 10.4141 54.7692 10.1094 54.6989 9.86328V9.79297H58.9001V9.86328C58.8298 10.1094 58.7595 10.4141 58.6891 10.7773C58.6305 11.1406 58.5778 11.5977 58.5309 12.1484C58.4958 12.6875 58.4606 13.332 58.4255 14.082C58.402 14.8203 58.3903 15.6875 58.3903 16.6836V28.127C58.3903 29.123 58.402 29.9961 58.4255 30.7461C58.4606 31.4844 58.4958 32.123 58.5309 32.6621C58.5778 33.2012 58.6305 33.6523 58.6891 34.0156C58.7595 34.3789 58.8298 34.6836 58.9001 34.9297V35H54.6989V34.9297ZM69.9722 28.127C69.9722 29.123 69.9839 29.9961 70.0073 30.7461C70.0425 31.4844 70.0777 32.123 70.1128 32.6621C70.1597 33.2012 70.2124 33.6523 70.271 34.0156C70.3413 34.3789 70.4116 34.6836 70.482 34.9297V35H66.2632V34.9297C66.3335 34.6836 66.398 34.3789 66.4566 34.0156C66.5269 33.6523 66.5796 33.2012 66.6148 32.6621C66.6616 32.123 66.6968 31.4844 66.7202 30.7461C66.7554 30.0078 66.773 29.1348 66.773 28.127V16.6836C66.773 15.6875 66.7554 14.8203 66.7202 14.082C66.6968 13.332 66.6616 12.6875 66.6148 12.1484C66.5796 11.6094 66.5269 11.1582 66.4566 10.7949C66.398 10.4199 66.3335 10.1094 66.2632 9.86328V9.79297L67.0015 9.86328C67.2241 9.88672 67.4702 9.9043 67.7398 9.91602C68.021 9.91602 68.3081 9.91602 68.6011 9.91602C69.0581 9.91602 69.6734 9.86328 70.4468 9.75781C71.232 9.64062 72.228 9.58203 73.4351 9.58203C74.5601 9.58203 75.5972 9.73438 76.5464 10.0391C77.5073 10.3437 78.3394 10.7891 79.0425 11.375C79.7456 11.9609 80.2905 12.6816 80.6773 13.5371C81.0757 14.3809 81.2749 15.3418 81.2749 16.4199C81.2749 17.2637 81.1636 18.0488 80.9409 18.7754C80.73 19.4902 80.4253 20.1406 80.0269 20.7266C79.6402 21.3125 79.1714 21.834 78.6206 22.291C78.0698 22.7363 77.4546 23.1113 76.7749 23.416L82.9448 32.082C83.2495 32.5156 83.5308 32.8906 83.7886 33.207C84.0581 33.5234 84.3101 33.7988 84.5445 34.0332C84.7905 34.2559 85.0249 34.4434 85.2476 34.5957C85.4702 34.7363 85.6987 34.8477 85.9331 34.9297V35H80.853C80.8179 34.7773 80.7007 34.4844 80.5015 34.1211C80.314 33.7461 80.0913 33.377 79.8335 33.0137L73.6109 24.2422C73.3413 24.2656 73.0718 24.2891 72.8023 24.3125C72.5327 24.3242 72.2573 24.3301 71.9761 24.3301C71.648 24.3301 71.314 24.3184 70.9741 24.2949C70.646 24.2715 70.312 24.2305 69.9722 24.1719V28.127ZM69.9722 22.8008C70.2886 22.8711 70.6109 22.9238 70.939 22.959C71.2671 22.9824 71.5835 22.9941 71.8882 22.9941C72.7671 22.9941 73.5698 22.8652 74.2964 22.6074C75.023 22.3379 75.6382 21.9336 76.1421 21.3945C76.6577 20.8555 77.0562 20.1875 77.3374 19.3906C77.6187 18.582 77.7593 17.6387 77.7593 16.5605C77.7593 15.6816 77.6597 14.8848 77.4605 14.1699C77.2612 13.4551 76.9624 12.8516 76.564 12.3594C76.1773 11.8555 75.6851 11.4687 75.0874 11.1992C74.4898 10.918 73.7925 10.7773 72.9956 10.7773C72.187 10.7773 71.5425 10.8184 71.062 10.9004C70.5816 10.9824 70.2183 11.0703 69.9722 11.1641V22.8008ZM107.13 35V34.9297C107.154 34.8711 107.171 34.7832 107.183 34.666C107.195 34.5488 107.201 34.4434 107.201 34.3496C107.201 33.9863 107.148 33.5879 107.042 33.1543C106.949 32.709 106.761 32.1582 106.48 31.502L104.353 26.7207C103.697 26.6973 102.824 26.6855 101.734 26.6855C100.644 26.6855 99.4662 26.6855 98.2005 26.6855C97.2748 26.6855 96.3783 26.6855 95.5111 26.6855C94.6556 26.6855 93.8822 26.6973 93.1908 26.7207L91.1693 31.3613C90.9935 31.7949 90.806 32.2695 90.6068 32.7852C90.4076 33.3008 90.308 33.8223 90.308 34.3496C90.308 34.502 90.3197 34.6309 90.3431 34.7363C90.3666 34.8301 90.39 34.8945 90.4134 34.9297V35H86.8275V34.9297C87.0384 34.707 87.3021 34.3145 87.6185 33.752C87.9349 33.1777 88.2806 32.4629 88.6556 31.6074L98.7279 9.26562H100.134L109.679 30.7461C109.902 31.25 110.13 31.7422 110.365 32.2227C110.611 32.6914 110.839 33.1133 111.05 33.4883C111.261 33.8633 111.449 34.1797 111.613 34.4375C111.777 34.6953 111.888 34.8594 111.947 34.9297V35H107.13ZM95.7396 25.1738C96.4193 25.1738 97.1166 25.1738 97.8314 25.1738C98.5462 25.1621 99.2435 25.1562 99.9232 25.1562C100.615 25.1445 101.277 25.1387 101.91 25.1387C102.542 25.127 103.117 25.1152 103.632 25.1035L98.6927 13.9414L93.8412 25.1738H95.7396Z" />
            </svg>
          </a>
        </div>
        <div class="col-auto">

        <button class="navbar-toggler d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>

          <div class="offcanvas offcanvas-end" tabindex="-1" id="offcanvasNavbar"
            aria-labelledby="offcanvasNavbarLabel">

            <div class="offcanvas-body">
              <ul class="navbar-nav justify-content-end flex-grow-1 gap-1 gap-md-5 pe-3">
                  <li class="nav-item">
                    <a class="nav-link" href="index.html">Home</a>
                  </li>
                <li class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle" href="#" id="dropdownShop" data-bs-toggle="dropdown"
                    aria-haspopup="true" aria-expanded="false">Shop</a>
                  <ul class="dropdown-menu list-unstyled" aria-labelledby="dropdownShop">
                    <li>
                      <a href="shop.html" class="dropdown-item item-anchor">Shop </a>
                    </li>
                    <li>
                      <a href="shop.html?gender=MALE" class="dropdown-item item-anchor">Shop for MALE</a>
                    </li>
                    <li>
                      <a href="shop.html?gender=FEMALE" class="dropdown-item item-anchor">Shop for FEMALE</a>
                    </li>
                    <li>
                      <a href="shop.html?gender=UNISEX" class="dropdown-item item-anchor">Shop for UNISEX</a>
                    </li>
                  </ul>
                </li>

                <li class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle active" href="#" id="dropdownPages" data-bs-toggle="dropdown"
                    aria-haspopup="true" aria-expanded="false">Pages</a>
                  <ul class="dropdown-menu list-unstyled" aria-labelledby="dropdownPages">
                    <li>
                      <a href="login.html" class="dropdown-item item-anchor">Sign In</a>
                    </li>
                   <li>
                      <a href="shop.html" class="dropdown-item item-anchor">Shop</a>
                    </li>
                    <li>
                      <a href="index.html#footer" class="dropdown-item item-anchor">Contact </a>
                    </li>
  
                    <li>
                      <a href="https://www.google.com/maps/place/Geneva,+Switzerland" class="dropdown-item item-anchor">Find us</a>
                    </li>
                  </ul>
                </li>
                <li class="nav-item">
                  <a class="nav-link" href="#footer">Contact</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div class="col-3 col-lg-auto">
          <ul class="list-unstyled d-flex m-0">
            <li class="d-none d-lg-block">
              <a href="login.html" class="text-uppercase mx-3">Sign In</span>
              </a> 
              </li>
              <li class="mx-2 d-block d-lg-none">
                <a href="login.html" class="signin-button text-dark" title="Sign In" aria-label="Sign In">
                <svg width="24" height="24" viewBox="0 0 24 24">
                 <use xlink:href="#user"></use>
                  </svg>
                  </a>
              </li>
          </ul>
        </div>
      </div>
    </div></nav>
    `,
	User: `<nav class="navbar navbar-expand-lg bg-light text-uppercase fs-6 p-3 border-bottom align-items-center" id="mainHome">
    <div class="container-fluid">
      <div class="row justify-content-between align-items-center w-100">

        <div class="col-auto">
          <a class="navbar-brand text-white" href="index.html">
            <svg width="112" height="45" viewBox="0 0 112 45" xmlns="http://www.w3.org/2000/svg" fill="#111">
              <path
                d="M2.51367 34.9297C2.58398 34.6836 2.64844 34.3789 2.70703 34.0156C2.77734 33.6523 2.83594 33.2012 2.88281 32.6621C2.92969 32.123 2.96484 31.4844 2.98828 30.7461C3.01172 29.9961 3.02344 29.123 3.02344 28.127V16.6836C3.02344 15.6875 3.01172 14.8203 2.98828 14.082C2.96484 13.332 2.92969 12.6875 2.88281 12.1484C2.83594 11.5977 2.77734 11.1406 2.70703 10.7773C2.64844 10.4141 2.58398 10.1094 2.51367 9.86328V9.79297H6.73242V9.86328C6.66211 10.1094 6.5918 10.4141 6.52148 10.7773C6.46289 11.1406 6.41016 11.5977 6.36328 12.1484C6.32812 12.6875 6.29297 13.332 6.25781 14.082C6.23438 14.8203 6.22266 15.6875 6.22266 16.6836V20.6035L16.4883 12.2188C17.6367 11.2813 18.2109 10.4727 18.2109 9.79297H23.1504V9.86328C22.459 10.0273 21.7559 10.3437 21.041 10.8125C20.3379 11.2695 19.5879 11.832 18.791 12.5L9.7207 20.0938L20.6367 32.082C21.0938 32.5508 21.4805 32.9434 21.7969 33.2598C22.125 33.5645 22.4121 33.8223 22.6582 34.0332C22.9043 34.2324 23.127 34.4023 23.3262 34.543C23.5371 34.6719 23.7539 34.8008 23.9766 34.9297V35H18.8262C18.7793 34.8945 18.6973 34.7598 18.5801 34.5957C18.4746 34.4316 18.3457 34.2617 18.1934 34.0859C18.0527 33.9102 17.8945 33.7285 17.7188 33.541C17.5547 33.3535 17.3965 33.1777 17.2441 33.0137L6.22266 20.9199V28.127C6.22266 29.123 6.23438 29.9961 6.25781 30.7461C6.29297 31.4844 6.32812 32.123 6.36328 32.6621C6.41016 33.2012 6.46289 33.6523 6.52148 34.0156C6.5918 34.3789 6.66211 34.6836 6.73242 34.9297V35H2.51367V34.9297ZM45.3846 35V34.9297C45.408 34.8711 45.4256 34.7832 45.4373 34.666C45.4491 34.5488 45.4549 34.4434 45.4549 34.3496C45.4549 33.9863 45.4022 33.5879 45.2967 33.1543C45.203 32.709 45.0155 32.1582 44.7342 31.502L42.6073 26.7207C41.951 26.6973 41.078 26.6855 39.9881 26.6855C38.8983 26.6855 37.7205 26.6855 36.4549 26.6855C35.5291 26.6855 34.6327 26.6855 33.7655 26.6855C32.91 26.6855 32.1366 26.6973 31.4452 26.7207L29.4237 31.3613C29.2479 31.7949 29.0604 32.2695 28.8612 32.7852C28.662 33.3008 28.5623 33.8223 28.5623 34.3496C28.5623 34.502 28.5741 34.6309 28.5975 34.7363C28.6209 34.8301 28.6444 34.8945 28.6678 34.9297V35H25.0819V34.9297C25.2928 34.707 25.5565 34.3145 25.8729 33.752C26.1893 33.1777 26.535 32.4629 26.91 31.6074L36.9823 9.26562H38.3885L47.9334 30.7461C48.1561 31.25 48.3846 31.7422 48.619 32.2227C48.8651 32.6914 49.0936 33.1133 49.3045 33.4883C49.5155 33.8633 49.703 34.1797 49.867 34.4375C50.0311 34.6953 50.1424 34.8594 50.201 34.9297V35H45.3846ZM33.994 25.1738C34.6737 25.1738 35.3709 25.1738 36.0858 25.1738C36.8006 25.1621 37.4979 25.1562 38.1776 25.1562C38.869 25.1445 39.5311 25.1387 40.1639 25.1387C40.7967 25.127 41.3709 25.1152 41.8866 25.1035L36.9471 13.9414L32.0955 25.1738H33.994ZM54.6989 34.9297C54.7692 34.6836 54.8337 34.3789 54.8923 34.0156C54.9509 33.6523 55.0036 33.2012 55.0505 32.6621C55.0973 32.123 55.1325 31.4844 55.1559 30.7461C55.1794 29.9961 55.1911 29.123 55.1911 28.127V16.6836C55.1911 15.6875 55.1794 14.8203 55.1559 14.082C55.1325 13.332 55.0973 12.6875 55.0505 12.1484C55.0036 11.5977 54.9509 11.1406 54.8923 10.7773C54.8337 10.4141 54.7692 10.1094 54.6989 9.86328V9.79297H58.9001V9.86328C58.8298 10.1094 58.7595 10.4141 58.6891 10.7773C58.6305 11.1406 58.5778 11.5977 58.5309 12.1484C58.4958 12.6875 58.4606 13.332 58.4255 14.082C58.402 14.8203 58.3903 15.6875 58.3903 16.6836V28.127C58.3903 29.123 58.402 29.9961 58.4255 30.7461C58.4606 31.4844 58.4958 32.123 58.5309 32.6621C58.5778 33.2012 58.6305 33.6523 58.6891 34.0156C58.7595 34.3789 58.8298 34.6836 58.9001 34.9297V35H54.6989V34.9297ZM69.9722 28.127C69.9722 29.123 69.9839 29.9961 70.0073 30.7461C70.0425 31.4844 70.0777 32.123 70.1128 32.6621C70.1597 33.2012 70.2124 33.6523 70.271 34.0156C70.3413 34.3789 70.4116 34.6836 70.482 34.9297V35H66.2632V34.9297C66.3335 34.6836 66.398 34.3789 66.4566 34.0156C66.5269 33.6523 66.5796 33.2012 66.6148 32.6621C66.6616 32.123 66.6968 31.4844 66.7202 30.7461C66.7554 30.0078 66.773 29.1348 66.773 28.127V16.6836C66.773 15.6875 66.7554 14.8203 66.7202 14.082C66.6968 13.332 66.6616 12.6875 66.6148 12.1484C66.5796 11.6094 66.5269 11.1582 66.4566 10.7949C66.398 10.4199 66.3335 10.1094 66.2632 9.86328V9.79297L67.0015 9.86328C67.2241 9.88672 67.4702 9.9043 67.7398 9.91602C68.021 9.91602 68.3081 9.91602 68.6011 9.91602C69.0581 9.91602 69.6734 9.86328 70.4468 9.75781C71.232 9.64062 72.228 9.58203 73.4351 9.58203C74.5601 9.58203 75.5972 9.73438 76.5464 10.0391C77.5073 10.3437 78.3394 10.7891 79.0425 11.375C79.7456 11.9609 80.2905 12.6816 80.6773 13.5371C81.0757 14.3809 81.2749 15.3418 81.2749 16.4199C81.2749 17.2637 81.1636 18.0488 80.9409 18.7754C80.73 19.4902 80.4253 20.1406 80.0269 20.7266C79.6402 21.3125 79.1714 21.834 78.6206 22.291C78.0698 22.7363 77.4546 23.1113 76.7749 23.416L82.9448 32.082C83.2495 32.5156 83.5308 32.8906 83.7886 33.207C84.0581 33.5234 84.3101 33.7988 84.5445 34.0332C84.7905 34.2559 85.0249 34.4434 85.2476 34.5957C85.4702 34.7363 85.6987 34.8477 85.9331 34.9297V35H80.853C80.8179 34.7773 80.7007 34.4844 80.5015 34.1211C80.314 33.7461 80.0913 33.377 79.8335 33.0137L73.6109 24.2422C73.3413 24.2656 73.0718 24.2891 72.8023 24.3125C72.5327 24.3242 72.2573 24.3301 71.9761 24.3301C71.648 24.3301 71.314 24.3184 70.9741 24.2949C70.646 24.2715 70.312 24.2305 69.9722 24.1719V28.127ZM69.9722 22.8008C70.2886 22.8711 70.6109 22.9238 70.939 22.959C71.2671 22.9824 71.5835 22.9941 71.8882 22.9941C72.7671 22.9941 73.5698 22.8652 74.2964 22.6074C75.023 22.3379 75.6382 21.9336 76.1421 21.3945C76.6577 20.8555 77.0562 20.1875 77.3374 19.3906C77.6187 18.582 77.7593 17.6387 77.7593 16.5605C77.7593 15.6816 77.6597 14.8848 77.4605 14.1699C77.2612 13.4551 76.9624 12.8516 76.564 12.3594C76.1773 11.8555 75.6851 11.4687 75.0874 11.1992C74.4898 10.918 73.7925 10.7773 72.9956 10.7773C72.187 10.7773 71.5425 10.8184 71.062 10.9004C70.5816 10.9824 70.2183 11.0703 69.9722 11.1641V22.8008ZM107.13 35V34.9297C107.154 34.8711 107.171 34.7832 107.183 34.666C107.195 34.5488 107.201 34.4434 107.201 34.3496C107.201 33.9863 107.148 33.5879 107.042 33.1543C106.949 32.709 106.761 32.1582 106.48 31.502L104.353 26.7207C103.697 26.6973 102.824 26.6855 101.734 26.6855C100.644 26.6855 99.4662 26.6855 98.2005 26.6855C97.2748 26.6855 96.3783 26.6855 95.5111 26.6855C94.6556 26.6855 93.8822 26.6973 93.1908 26.7207L91.1693 31.3613C90.9935 31.7949 90.806 32.2695 90.6068 32.7852C90.4076 33.3008 90.308 33.8223 90.308 34.3496C90.308 34.502 90.3197 34.6309 90.3431 34.7363C90.3666 34.8301 90.39 34.8945 90.4134 34.9297V35H86.8275V34.9297C87.0384 34.707 87.3021 34.3145 87.6185 33.752C87.9349 33.1777 88.2806 32.4629 88.6556 31.6074L98.7279 9.26562H100.134L109.679 30.7461C109.902 31.25 110.13 31.7422 110.365 32.2227C110.611 32.6914 110.839 33.1133 111.05 33.4883C111.261 33.8633 111.449 34.1797 111.613 34.4375C111.777 34.6953 111.888 34.8594 111.947 34.9297V35H107.13ZM95.7396 25.1738C96.4193 25.1738 97.1166 25.1738 97.8314 25.1738C98.5462 25.1621 99.2435 25.1562 99.9232 25.1562C100.615 25.1445 101.277 25.1387 101.91 25.1387C102.542 25.127 103.117 25.1152 103.632 25.1035L98.6927 13.9414L93.8412 25.1738H95.7396Z" />
            </svg>
          </a>
        </div>
        <div class="col-auto">
          <button class="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar"
            aria-controls="offcanvasNavbar">
            <span class="navbar-toggler-icon"></span>
          </button>

          <div class="offcanvas offcanvas-end" tabindex="-1" id="offcanvasNavbar"
            aria-labelledby="offcanvasNavbarLabel">
            <div class="offcanvas-header">
              <h5 class="offcanvas-title" id="offcanvasNavbarLabel">Menu</h5>
              <button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas"
                aria-label="Close"></button>
            </div>
            <div class="offcanvas-body">
              <ul class="navbar-nav justify-content-end flex-grow-1 gap-1 gap-md-5 pe-3">
                  <li class="nav-item">
                    <a class="nav-link" href="index.html">Home</a>
                  </li>

                <li class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle" href="#" id="dropdownShop" data-bs-toggle="dropdown"
                    aria-haspopup="true" aria-expanded="false">Shop</a>
                  <ul class="dropdown-menu list-unstyled" aria-labelledby="dropdownShop">
                    <li>
                      <a href="shop.html" class="dropdown-item item-anchor">Shop </a>
                    </li>
                    <li>
                      <a href="shop.html?gender=MALE" class="dropdown-item item-anchor">Shop for MALE</a>
                    </li>
                    <li>
                      <a href="shop.html?gender=FEMALE" class="dropdown-item item-anchor">Shop for FEMALE</a>
                    </li>
                    <li>
                      <a href="shop.html?gender=UNISEX" class="dropdown-item item-anchor">Shop for UNISEX</a>
                    </li>
                  </ul>
                </li>
                <li class="nav-item">
                  <a class="nav-link active" href="#">Orders</a>
                </li>
                <li class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle" href="#" id="dropdownPages" data-bs-toggle="dropdown"
                    aria-haspopup="true" aria-expanded="false">Account</a>
                  <ul class="dropdown-menu list-unstyled" aria-labelledby="dropdownPages">
                    <li>
                      <a href="cart.html" class="dropdown-item item-anchor">Cart</a>
                    </li>
                    <li>
                      <a href="wishlist.html" class="dropdown-item item-anchor">Wishlist</a>
                    </li>
                    <li>
                      <a href="passwordreset.html" class="dropdown-item item-anchor">Reset Password</a>
                    </li>
                    <li>
                      <a href="update.html" class="dropdown-item item-anchor">Update Address</a>
                    </li>
                    <li>
                      <a href="orderhistory.html" class="dropdown-item item-anchor">Order Tracking </a>
                    </li>
                    <li>
                      <a onclick="logout();return false;" class="dropdown-item item-anchor">Log out</a>
                    </li>
                  </ul>
                </li>
                <li class="nav-item">
                  <a class="nav-link" href="index.html#footer">Contact</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div class="col-3 col-lg-auto">
          <ul class="list-unstyled d-flex m-0">
            <li class="d-none d-lg-block">
              <a href="wishlist.html" class="text-uppercase mx-3">
                              <svg width="24" height="24" viewBox="0 0 24 24">
                  <use xlink:href="#heart"></use>
                </svg>
              </a>
            </li>
             <li class="d-none d-lg-block">
              <a class="text-uppercase mx-3">
                  <svg width="24" height="24" viewBox="0 0 24 24">
                  <use xlink:href="#hert"></use>
                </svg>
              </a>
            </li>
            <li class="d-none d-lg-block">
              <a href="cart.html" class="link">
              <svg width="24" height="24" viewBox="0 0 24 24">
                  <use xlink:href="#cart"></use>
                </svg>
              </a>
            </li>
            <li class="d-lg-none">
              <a href="wishlist.html" class="mx-2">
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <use xlink:href="#heart"></use>
                </svg>
              </a>
            </li>
            <li class="search-box" class="mx-2">
              <a class="search-button">
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <use xlink:href="#searc"></use>
                </svg>
              </a>
              </li>
            <li class="d-lg-none">
              <a href="cart.html" class="link">
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <use xlink:href="#cart"></use>
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div></nav>`
}

function logout() {
	localStorage.removeItem("access_token");
	window.location.href = "/index.html";
}

function loadNavbar(userType) {
	console.log(`Attempting to load ${userType} navbar`);
	const navbarContainer = document.getElementById('navbar-container');

	if (navbarContainer && navbars[userType]) {
		navbarContainer.innerHTML = navbars[userType];
		console.log(`${userType} navbar loaded successfully`);
	} else {
		console.error('Navbar container not found or invalid user type:', userType);
		// Fallback: create navbar container if it doesn't exist
		if (!navbarContainer) {
			const fallbackContainer = document.createElement('div');
			fallbackContainer.id = 'navbar-container';
			document.body.insertBefore(fallbackContainer, document.body.firstChild);
			fallbackContainer.innerHTML = navbars[userType] || navbars['Guest'];
			console.log('Created fallback navbar container');
		}
	}
}

async function initializeAuth() {
	try {
		const header = localStorage.getItem("access_token");
		console.log("JWT being sent:", header ? "Token present" : "No token");

		if (!header) {
			loadNavbar('Guest');
			return;
		}

		const response = await fetch(`http://${baseHost}:8080/api/v1/home/check`, {
			method: "GET",
			headers: {
				"Authorization": `Bearer ${header}`,
				"Content-Type": "application/json"
			},
		});

		if (response.status === 401) {
			console.log("Unauthorized access - showing guest navbar");
			loadNavbar('Guest');
		} else if (response.status === 200) {
			const isAdmin = await response.json();
			if (isAdmin === true) {
				console.log("Admin user detected - showing admin navbar");
				loadNavbar('Admin');
			} else if (isAdmin === false) {
				console.log("Regular user detected - showing user navbar");
				loadNavbar('User');
			} else {
				console.warn("Unexpected response format - showing guest navbar");
				loadNavbar('Guest');
			}
		} else {
			console.log(`Unexpected status code: ${response.status} - showing guest navbar`);
			loadNavbar('Guest');
		}
	} catch (error) {
		console.error("Error checking authentication:", error);
		console.log("Error occurred - showing guest navbar");
		loadNavbar('Guest');
	}
}


class OrderHistoryManager {
	constructor() {
		this.API_BASE_URL = `http://${baseHost}:8080/api/v1`;
		this.accessToken = this.getAccessToken();
		this.currentPage = 0;
		this.pageSize = 10; // Updated to match increased controller pageSize
		this.totalPages = 0;
		this.orders = [];
		this.init();
	}

	init() {
		console.log('OrderHistoryManager initialized');
		console.log('Access Token:', this.accessToken ? 'Present' : 'Missing');

		if (!this.accessToken) {
			console.error('No access token found');
			this.showErrorToast('Authentication required. Please login again.');
			return;
		}

		this.loadOrderHistory();
	}

	getAccessToken() {
		const token = sessionStorage.getItem('access_token') || localStorage.getItem('access_token');
		console.log('Getting access token from storage:', token ? 'Found' : 'Not found');
		return token;
	}

	async loadOrderHistory(page = 0) {
		console.log(`Loading order history - Page: ${page}, PageSize: ${this.pageSize}`);
		this.currentPage = page;
		this.showLoading(true);

		try {
			// Remove userId parameter since controller uses @AuthenticationPrincipal
			const url = `${this.API_BASE_URL}/history/past/orders?page=${page}`;
			console.log('API URL:', url);

			const response = await this.makeAPICall(url, {
				method: 'GET'
			});
			console.log('API Response status:', response.status);
			console.log('API Response headers:', Object.fromEntries(response.headers.entries()));

			if (response.ok) {
				const data = await response.json();
				console.log('API Response data:', data);

				this.orders = data.content || [];
				this.totalPages = data.totalPages || 0;

				console.log(`Loaded ${this.orders.length} orders, Total pages: ${this.totalPages}`);

				this.displayOrders();
				this.setupPagination();

				const ordersContainer = document.getElementById('ordersContainer');
				if (ordersContainer) {
					ordersContainer.style.display = 'block';
				} else {
					console.error('ordersContainer element not found');
				}

				if (this.orders.length === 0 && page === 0) {
					this.showEmptyState();
				}
			} else {
				const errorText = await response.text();
				console.error('API Error response:', errorText);
				throw new Error(`HTTP ${response.status}: ${errorText || 'Failed to fetch order history'}`);
			}
		} catch (error) {
			console.error('Error loading order history:', error);
			console.error('Error stack:', error.stack);
			this.showErrorToast(`Failed to load order history: ${error.message}`);

			if (this.orders.length === 0) {
				this.showEmptyState();
			}
		} finally {
			this.showLoading(false);
		}
	}

	displayOrders() {
		console.log('Displaying orders:', this.orders.length);
		const container = document.getElementById('ordersContainer');

		if (!container) {
			console.error('ordersContainer element not found in DOM');
			return;
		}

		container.innerHTML = '';

		if (this.orders.length === 0) {
			console.log('No orders to display');
			return;
		}

		this.orders.forEach((order, index) => {
			console.log(`Creating card for order ${index + 1}:`, order);
			const orderCard = this.createOrderCard(order);
			container.appendChild(orderCard);
		});

		console.log('All order cards created and appended');
	}

	createOrderCard(order) {
		const card = document.createElement('div');
		const statusClass = this.getStatusClass(order);
		const statusText = this.getStatusText(order);

		console.log(`Order ${order.orderId} - Status: ${statusText}, Class: ${statusClass}`);

		card.className = `order-card ${statusClass}`;
		card.style.cursor = 'pointer';
		card.onclick = () => this.navigateToOrderView(order.orderId);

		const borderColor = this.getStatusBorderColor(order);

		card.innerHTML = `
            <div class="card-body p-4" style="font-family: 'Jost', sans-serif; border-left: 4px solid ${borderColor};">
                <div class="order-header d-flex justify-content-between align-items-center mb-3">
                    <div class="order-id fw-bold" style="cursor: pointer; font-family: 'Marcellus', serif; color: ${borderColor};" onclick="event.stopPropagation(); window.orderHistoryManager.navigateToOrderView(${order.orderId})">
                        <i class="fas fa-receipt me-2"></i>Order #${order.orderId}
                    </div>
                    <div class="order-status badge ${this.getStatusBadgeClass(order)} p-2" style="font-family: 'Jost', sans-serif;">
                        <i class="${this.getStatusIcon(order)} me-1"></i>${statusText}
                    </div>
                </div>
                
                <div class="order-details row g-3">
                    <div class="col-6">
                        <div class="detail-item p-2 bg-light rounded">
                            <div class="detail-label small text-muted mb-1" style="font-family: 'Jost', sans-serif;">Order Date</div>
                            <div class="detail-value fw-semibold" style="font-family: 'Marcellus', serif;">
                                <i class="fas fa-calendar-alt me-2" style="color: ${borderColor};"></i>${order.orderDate || 'N/A'}
                            </div>
                        </div>
                    </div>
                    
                    <div class="col-6">
                        <div class="detail-item p-2 bg-light rounded">
                            <div class="detail-label small text-muted mb-1" style="font-family: 'Jost', sans-serif;">Remaining Price</div>
                            <div class="detail-value fw-semibold text-success" style="font-family: 'Marcellus', serif;">
                                <i class="fas fa-dollar-sign me-2"></i>${this.formatPrice(order.remainingPrice)}
                            </div>
                        </div>
                    </div>
                    
                    <div class="col-6">
                        <div class="detail-item p-2 bg-light rounded">
                            <div class="detail-label small text-muted mb-1" style="font-family: 'Jost', sans-serif;">Status</div>
                            <div class="detail-value fw-semibold" style="font-family: 'Marcellus', serif;">
                                <i class="${this.getStatusIcon(order)} me-2" style="color: ${borderColor};"></i>${this.getProcessingStatus(order)}
                            </div>
                        </div>
                    </div>
                    
                    <div class="col-6">
                        <div class="detail-item p-2 rounded text-center" style="cursor: pointer; font-family: 'Jost', sans-serif; background-color: ${borderColor}15; border: 1px solid ${borderColor};" onclick="event.stopPropagation(); window.orderHistoryManager.navigateToOrderView(${order.orderId})">
                            <div class="detail-value fw-semibold" style="color: ${borderColor};">
                                <i class="fas fa-eye me-2"></i>View Details
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

		// Add hover effect for better UX
		card.addEventListener('mouseenter', () => {
			card.style.transform = 'translateY(-5px)';
			card.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
			card.style.transition = 'all 0.3s ease';
		});

		card.addEventListener('mouseleave', () => {
			card.style.transform = 'translateY(0)';
			card.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
			card.style.transition = 'all 0.3s ease';
		});

		return card;
	}

	getStatusClass(order) {
		// active: false = already delivered
		if (!order.active) {
			console.log(`Order ${order.orderId}: delivered (active=${order.active})`);
			return 'delivered';
		}

		// active: true, processed: true = packed (on the way)
		if (order.active && order.processed) {
			console.log(`Order ${order.orderId}: packed (active=${order.active}, processed=${order.processed})`);
			return 'packed';
		}

		// active: true, processed: false = in progress OR cancelled
		// Note: You might want to add a 'cancelled' field to distinguish between in-progress and cancelled
		// For now, treating active=true, processed=false as in-progress
		console.log(`Order ${order.orderId}: in-progress (active=${order.active}, processed=${order.processed})`);
		return 'in-progress';
	}

	getStatusText(order) {
		// active: false = delivered
		if (!order.active) return 'Delivered';

		// active: true, processed: true = packed (on the way)
		if (order.active && order.processed) return 'Packed';

		// active: true, processed: false = in progress
		// Note: If you have a separate 'cancelled' field, you can check it here
		// if (order.active && !order.processed && order.cancelled) return 'Cancelled';

		return 'In Progress';
	}

	getStatusBadgeClass(order) {
		// active: false = delivered (green)
		if (!order.active) return 'bg-success';

		// active: true, processed: true = packed (gray)
		if (order.active && order.processed) return 'bg-secondary';

		// active: true, processed: false = in progress (dark yellow)
		// Note: If you have a cancelled status, use 'bg-danger' for cancelled
		// if (order.active && !order.processed && order.cancelled) return 'bg-danger';

		return 'bg-warning text-dark';
	}

	getStatusIcon(order) {
		// active: false = delivered (white tick)
		if (!order.active) return 'fas fa-check-circle text-white';

		// active: true, processed: true = packed (white box/package icon)
		if (order.active && order.processed) return 'fas fa-box text-white';

		// active: true, processed: false = in progress (white clock)
		// Note: If you have a cancelled status, use 'fas fa-times-circle text-white' for cancelled
		// if (order.active && !order.processed && order.cancelled) return 'fas fa-times-circle text-white';

		return 'fas fa-clock text-white';
	}

	getProcessingStatus(order) {
		// active: false = delivered
		if (!order.active) return 'Delivered';

		// active: true, processed: true = packed
		if (order.active && order.processed) return 'Packed & On the Way';

		// active: true, processed: false = in progress
		// Note: If you have a cancelled status, return 'Cancelled' for cancelled orders
		// if (order.active && !order.processed && order.cancelled) return 'Cancelled';

		return 'In Progress';
	}

	getStatusBorderColor(order) {
		// active: false = delivered (green border)
		if (!order.active) return '#28a745';

		// active: true, processed: true = packed (gray border)
		if (order.active && order.processed) return '#6c757d';

		// active: true, processed: false = in progress (dark yellow border)
		// Note: If you have a cancelled status, use '#dc3545' (red) for cancelled
		// if (order.active && !order.processed && order.cancelled) return '#dc3545';

		return '#ffc107';
	}

	formatPrice(price) {
		if (!price) return '0.00';
		return parseFloat(price).toFixed(2);
	}

	setupPagination() {
		console.log(`Setting up pagination - Current: ${this.currentPage}, Total: ${this.totalPages}`);
		const paginationWrapper = document.getElementById('paginationWrapper');
		const pagination = document.getElementById('pagination');

		if (!paginationWrapper || !pagination) {
			console.error('Pagination elements not found in DOM');
			return;
		}

		if (this.totalPages <= 1) {
			console.log('Only one page or less, hiding pagination');
			paginationWrapper.style.display = 'none';
			return;
		}

		paginationWrapper.style.display = 'block';
		pagination.innerHTML = '';

		// Previous button
		const prevLi = document.createElement('li');
		prevLi.className = `page-item ${this.currentPage === 0 ? 'disabled' : ''}`;
		prevLi.innerHTML = `
            <a class="page-link" href="#" data-page="${this.currentPage - 1}">
                <i class="fas fa-chevron-left"></i>
            </a>
        `;
		pagination.appendChild(prevLi);

		// Page numbers
		const startPage = Math.max(0, this.currentPage - 2);
		const endPage = Math.min(this.totalPages - 1, this.currentPage + 2);

		for (let i = startPage; i <= endPage; i++) {
			const pageLi = document.createElement('li');
			pageLi.className = `page-item ${i === this.currentPage ? 'active' : ''}`;
			pageLi.innerHTML = `<a class="page-link" href="#" data-page="${i}">${i + 1}</a>`;
			pagination.appendChild(pageLi);
		}

		// Next button
		const nextLi = document.createElement('li');
		nextLi.className = `page-item ${this.currentPage === this.totalPages - 1 ? 'disabled' : ''}`;
		nextLi.innerHTML = `
            <a class="page-link" href="#" data-page="${this.currentPage + 1}">
                <i class="fas fa-chevron-right"></i>
            </a>
        `;
		pagination.appendChild(nextLi);

		// Add click event listeners
		pagination.addEventListener('click', (e) => {
			e.preventDefault();
			if (e.target.closest('.page-link') && !e.target.closest('.page-item').classList.contains('disabled')) {
				const page = parseInt(e.target.closest('.page-link').dataset.page);
				console.log('Pagination clicked, navigating to page:', page);
				if (!isNaN(page) && page >= 0 && page < this.totalPages) {
					this.loadOrderHistory(page);
					this.scrollToTop();
				}
			}
		});

		console.log('Pagination setup complete');
	}

	showEmptyState() {
		console.log('Showing empty state');
		const emptyState = document.getElementById('emptyState');
		const ordersContainer = document.getElementById('ordersContainer');
		const paginationWrapper = document.getElementById('paginationWrapper');

		if (emptyState) {
			emptyState.style.display = 'block';
		} else {
			console.error('emptyState element not found');
		}

		if (ordersContainer) {
			ordersContainer.style.display = 'none';
		}

		if (paginationWrapper) {
			paginationWrapper.style.display = 'none';
		}
	}

	navigateToOrderView(orderId) {
		console.log('Navigating to order view for order:', orderId);
		window.location.href = `orderview.html?id=${orderId}`;
	}

	// Keep the old method for backward compatibility
	navigateToOrderInfo(orderId) {
		console.log('Redirecting to new order view method');
		this.navigateToOrderView(orderId);
	}

	scrollToTop() {
		window.scrollTo({
			top: 0,
			behavior: 'smooth'
		});
	}

	async makeAPICall(url, options = {}) {
		console.log('Making API call:', url, options);

		if (!this.accessToken) {
			console.error('No access token available for API call');
			throw new Error('No access token available');
		}

		const defaultOptions = {
			headers: {
				'Content-Type': 'application/json',
				'Authorization': `Bearer ${this.accessToken}`
			}
		};

		const mergedOptions = {
			...defaultOptions,
			...options,
			headers: {
				...defaultOptions.headers,
				...options.headers
			}
		};

		console.log('Request headers:', mergedOptions.headers);

		try {
			const response = await fetch(url, mergedOptions);
			console.log('Fetch completed with status:', response.status);

			if (response.status === 401) {
				console.error('Unauthorized access - token may be expired');
				this.handleUnauthorized();
				throw new Error('Unauthorized access');
			}

			return response;
		} catch (error) {
			console.error('Fetch error:', error);
			throw error;
		}
	}

	handleUnauthorized() {
		console.log('Handling unauthorized access');
		this.showErrorToast('Your session has expired. Please login again.');
		// Don't redirect, just show error
		console.log('Session expired, staying on current page');
	}

	showLoading(show, message = 'Loading your order history...') {
		console.log('Show loading:', show, message);
		const overlay = document.getElementById('loadingOverlay');

		if (!overlay) {
			console.error('loadingOverlay element not found');
			return;
		}

		const loadingText = overlay.querySelector('h5');

		if (show) {
			if (loadingText) {
				loadingText.textContent = message;
			}
			overlay.style.display = 'flex';
		} else {
			overlay.style.display = 'none';
		}
	}

	showErrorToast(message) {
		console.log('Showing error toast:', message);
		const toast = document.getElementById('errorToast');
		const toastBody = document.getElementById('errorToastBody');

		if (!toast || !toastBody) {
			console.error('Toast elements not found, falling back to alert');
			alert(message);
			return;
		}

		toastBody.textContent = message;

		try {
			const bsToast = new bootstrap.Toast(toast);
			bsToast.show();
		} catch (error) {
			console.error('Bootstrap toast error:', error);
			alert(message);
		}
	}

	showSuccessToast(message) {
		console.log('Showing success toast:', message);
		const toast = document.getElementById('successToast');
		const toastBody = document.getElementById('successToastBody');

		if (!toast || !toastBody) {
			console.error('Success toast elements not found');
			return;
		}

		toastBody.textContent = message;

		try {
			const bsToast = new bootstrap.Toast(toast);
			bsToast.show();
		} catch (error) {
			console.error('Bootstrap success toast error:', error);
		}
	}

	// Method to manually refresh data
	refresh() {
		console.log('Manual refresh triggered');
		this.loadOrderHistory(this.currentPage);
	}
}

window.orderHistoryManager = null;
document.addEventListener('DOMContentLoaded', async () => {
	try {
		await initializeAuth();
	} catch (error) {
		loadNavbar('Guest');
	}
	console.log('DOM loaded, initializing OrderHistoryManager');
	window.orderHistoryManager = new OrderHistoryManager();
});

window.addEventListener('popstate', () => {
	console.log('Browser navigation detected, reloading page');
	window.location.reload();
});

document.addEventListener('keydown', (e) => {
	if (e.key === 'F5' || (e.ctrlKey && e.key === 'r')) {
		e.preventDefault();
		console.log('Refresh key pressed, reloading manually');
		if (window.orderHistoryManager) {
			window.orderHistoryManager.refresh();
		} else {
			window.location.reload();
		}
	}
});

// Add manual refresh function for debugging
window.refreshOrderHistory = () => {
	console.log('Manual refresh function called');
	if (window.orderHistoryManager) {
		window.orderHistoryManager.refresh();
	} else {
		console.error('OrderHistoryManager not available');
	}
};