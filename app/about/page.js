import data from "@/content/data.json";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import PromiseSection from "@/components/PromiseSection";
import Partnership from "@/components/Partnership";
import Advisor from "@/components/Advisor";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import SideNav from "@/components/SideNav";

export const metadata = {
  title: `기업소개 | ${data.site.title}`,
  description: data.site.description,
};

export default function AboutPage() {
  return (
    <>
      <TopBar data={data.topBar} />
      <Header header={data.header} nav={data.nav} />
      <main>
        <PageHero data={data.pageHeroes.about} />
        <PromiseSection data={data.promise} />
        <Advisor data={data.ceo} />
        <Partnership data={data.partnership} />
        <Location data={data.location} />
      </main>
      <SideNav items={[{ id: "about", label: "회사 소개" }, { id: "ceo", label: "대표·회사소개서" }, { id: "partnership", label: "협력 파트너" }, { id: "location", label: "오시는 길" }]} />
      <Footer data={data.footer} />
    </>
  );
}
