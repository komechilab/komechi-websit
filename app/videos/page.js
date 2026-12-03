import data from "@/content/data.json";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import VideoGallery from "@/components/VideoGallery";
import Footer from "@/components/Footer";

export const metadata = {
  title: `영상 | ${data.site.title}`,
  description: data.site.description,
};

export default function VideosPage() {
  const channel = data.channels.items.find((c) => c.href.includes("youtube"));
  return (
    <>
      <TopBar data={data.topBar} />
      <Header header={data.header} nav={data.nav} />
      <main>
        <PageHero data={data.pageHeroes.videos} />
        <VideoGallery data={data.videos} channelHref={channel?.href ?? "https://www.youtube.com/@komechilab"} />
      </main>
      <Footer data={data.footer} />
    </>
  );
}
