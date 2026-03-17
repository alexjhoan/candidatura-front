import Head from 'next/head'
import { AppProvider } from '@/context/AppContext'
import MainLayout from '@/layouts/MainLayout'

export default function App({ Component, pageProps }: any) {
  return (
    <AppProvider>
      <Head>
        <title>WeAreContent Wizard</title>
      </Head>
      <MainLayout>
        <Component {...pageProps} />
      </MainLayout>
    </AppProvider>
  )
}
