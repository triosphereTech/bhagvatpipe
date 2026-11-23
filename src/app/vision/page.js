import PageBanner from '@/components/global/PageBanner'
import VisionPage from '@/components/vision/VisionPage'
import React from 'react'

export const metadata = {
  title: "Vision",
  description:
    "The vision of Bhagvat Pipe: delivering durable, leak-proof and high-performance plumbing solutions across India.",
  alternates: { canonical: "/vision" },
};

function page() {
  return (
    <>
    <PageBanner
        title="Vision"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Vision" },
        ]}
      />
      <VisionPage/>
    </>
  )
}

export default page
