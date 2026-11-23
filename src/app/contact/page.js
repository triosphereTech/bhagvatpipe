import ContactFormSection from '@/components/contact/ContactFormSection'
import ContactHero from '@/components/contact/ContactHero'
import PageBanner from '@/components/global/PageBanner'
import React from 'react'

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Bhagvat Pipe in Ahmedabad, Gujarat for CPVC, UPVC and SWR pipes and fittings, dealer enquiries and bulk orders.",
  alternates: { canonical: "/contact" },
};

function page() {
  return (
    <>
    <PageBanner
        title="Contact Us"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />
        <ContactHero/>
        <ContactFormSection/>
    </>
  )
}

export default page
