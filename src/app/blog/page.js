import PageBanner from "@/components/global/PageBanner";
import BlogList from "@/components/blog/bloglist";
import { blogs } from "@/data/blogs";

export const metadata = {
  title: "Blogs",
  description:
    "Read Bhagvat Pipe insights about CPVC pipes, UPVC pipes, SWR systems, pipe installation, plumbing solutions, and buying guides.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageBanner
        title="Blogs"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blogs" },
        ]}
      />
      <BlogList blogs={blogs} />
    </>
  );
}


// import { BlogList } from "@blugin/next";

// export default function BlogPage({ searchParams }){
//   return (
//     <>
//     <div className="bg-white text-[#17171a] pt-36">
//     <BlogList searchParams={searchParams} />;
//     </div>
//     </>

    
//   )
// }
