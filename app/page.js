import data from "@/content/data.json";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HomeOverview from "@/components/HomeOverview";
import QuickLinks from "@/components/QuickLinks";
import HomeChannels from "@/components/HomeChannels";
import Footer from "@/components/Footer";
import SideNav from "@/components/SideNav";

export default function Home() {
  return (
    <>
      <TopBar data={data.topBar} />
      <Header header={data.header} nav={data.nav} />
      <main>
        <Hero data={data.hero} />
        <HomeOverview data={data.overview} />
        <QuickLinks data={data.quickLinks} />
        <HomeChannels data={data.channels} />
      </main>
      <SideNav items={[{ id: "overview", label: "회사 한눈에" }, { id: "quick", label: "바로가기" }, { id: "channels", label: "채널" }]} />
      <Footer data={data.footer} />
    </>
  );
}
