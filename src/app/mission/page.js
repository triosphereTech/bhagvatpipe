import PageBanner from '@/components/global/PageBanner'
import MissionPage from '@/components/mission/MissionPage'
import React from 'react'

export const metadata = {
  title: "Mission",
  description:
    "The mission of Bhagvat Pipe: quality CPVC, UPVC and SWR pipes and fittings for residential, commercial and industrial projects.",
  alternates: { canonical: "/mission" },
};

function page() {
  return (
    <>
    <PageBanner
        title="Mission"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Mission" },
        ]}
        />
        <MissionPage/>
    </>
  )
}

export default page
