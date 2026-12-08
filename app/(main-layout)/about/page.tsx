import type { Metadata } from "next";
import About from "@/components/ui/pages/about/About";
import { getAbout, getAchievements } from "@/helper/fetchData";

export const metadata: Metadata = {
    title: "Planet | History - Rakibul Hasan Portfolio",
    description: "About Rakibul Hasan",
};

const AboutPage = async () => {
    const [aboutData, achievementsData] = await Promise.all([
        getAbout(),
        getAchievements(),
    ]);

    return (
        <About aboutData={aboutData} achievementsData={achievementsData} />
    )
}

export default AboutPage;