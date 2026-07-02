import React, { Fragment } from 'react';
import { Modal } from '@redq/reuse-modal';
import '@redq/reuse-modal/es/index.css';
import 'antd/dist/antd.css';
import Layout from 'components/Layout/Layout';
import { DefaultSeo } from 'next-seo';
import { LanguageProvider } from 'components/Utils/useTranslation';
import metadata from "assets/image/hosting/metadata.png";

export default ({ Component, pageProps }) => (
  <LanguageProvider>
    <Layout>
      <Modal />
      <DefaultSeo
        title="TRƯỜNG ĐẠI HỌC SOTAUNI CỔNG THÔNG TIN ĐÀO TẠO"
        description="Trang Web cung cấp thông tin về Trường Đại học SotaUni"
        openGraph={{
          type: 'website',
          locale: 'vi_VN',
          url: 'https://tuyensinhsota.aisenote.com/',
          site_name: 'TRƯỜNG ĐẠI HỌC SOTAUNI CỔNG THÔNG TIN ĐÀO TẠO',
          images: [
            {
              url: metadata,
              width: 800,
              height: 600,
              alt: 'Banner',
            },
          ],
        }}
        twitter={{
          handle: '@handle',
          site: '@site',
          cardType: 'summary_large_image',
        }}
      />
      <Component {...pageProps} />
    </Layout>
  </LanguageProvider>
);
