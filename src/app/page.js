import Banner from "@/components/home/Banner";
import Customer from "@/components/home/Customers";
import HeadingBanner from "@/components/home/headingBanner";
import News from "@/components/home/News";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <HeadingBanner/>
      <Customer/>
      <News/>
    </>
  );
}
