import { news, NewsArticle } from "@/data/news";
import { notFound } from "next/navigation";

import '@/styles/pages/_news.scss';

interface Props {
    params: Promise<{ slug: string }>;
}

export default async function Page({ params }: Props) {

    const { slug } = await params

    const article = news.find((article: NewsArticle) => article.slug == slug)

    if (!article) {
        notFound()
    }

    const imageCount = Math.max(article.images.length, 1);
    const baseChunkSize = Math.floor(article.paragraphs.length / imageCount);

    const sections = Array.from({ length: imageCount }, (_, index) => {
        const start = index * baseChunkSize;
        const isLast = index === imageCount - 1;
        const end = isLast ? article.paragraphs.length : start + baseChunkSize;

        return {
            index,
            paragraphs: article.paragraphs.slice(start, end),
            image: article.images[index],
        };
    });

    const [firstSection, ...extraSections] = sections;

    return (
        <div id="page-news">
            <section id="content">
                <img id='broken-circle' className='element' src="/assets/broken-circle.svg" alt="" />
                <img id='pink-ribbon' className='element' src="/assets/pink-ribbon.png" alt="" />
                <img id='circle-set' src="/assets/circle-set.png" className='element' alt="" />
                <div className="wrapper">
                    {firstSection && (
                        <div className="news news--even">
                            <div className="news__text">
                                <div className="text">
                                    <p className="mini-title">{article.date}</p>
                                    <h2>{article.title}</h2>
                                </div>
                                <div className="news__paragraphs">
                                    {firstSection.paragraphs.map((paragraph: string, idx: number) => (
                                        <p key={idx}>{paragraph}</p>
                                    ))}
                                </div>
                            </div>
                            {firstSection.image && (
                                <div className="news__image">
                                    <img
                                        className="border-radius-md shadow"
                                        src={`/news/${article.slug}/${firstSection.image.src}`}
                                        alt={firstSection.image.caption ?? ""}
                                    />
                                    <p>{firstSection.image.caption}</p>
                                </div>
                            )}
                        </div>
                    )}

                    {extraSections.map((section) => (
                        <div
                            key={section.index}
                            className={`news ${section.index % 2 === 0 ? "news--even" : "news--odd"}`}
                        >
                            <div className="news__text">
                                <div className="news__paragraphs">
                                    {section.paragraphs.map((paragraph: string, idx: number) => (
                                        <p key={`${section.index}-${idx}`}>{paragraph}</p>
                                    ))}
                                </div>
                            </div>
                            {section.image && (
                                <div className="news__image">
                                    <img
                                        className="border-radius-md shadow"
                                        src={`/news/${article.slug}/${section.image.src}`}
                                        alt={section.image.caption ?? ""}
                                    />
                                    <p>{section.image.caption}</p>
                                </div>
                            )}
                        </div>
                    ))}
                    <p><b>All content on this website is created for entertainment and world-building purposes. References to real-world companies, individuals, brands, or fictional characters are purely creative and do not imply any official affiliation, endorsement, or involvement from the respective parties.</b></p>
                </div>
            </section>
        </div>
    )
}