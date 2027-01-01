export interface NewsArticle {
    slug: string;
    title: string;
    date: string;
    images: NewsImage[]
    paragraphs: string[];
}

export interface NewsImage {
    src: string,
    caption: string
}
export const news: NewsArticle[] = [
    {
        slug: "random-play-partnership",
        title: "Arcadia Announces Strategic Partnership with Random Play",
        date: "2027-01-01",
        images: [
            {
                src: "managers.webp",
                caption: "Bell and Wise: Owners of Random Play"
            },
            {
                src: "video-stock.webp",
                caption: "Random Play's extensive video collection"
            }
        ],
        paragraphs: [
            "Arcadia is excited to announce a new strategic partnership with Random Play, the well-known video rental store in New Eridu operated by Belle and Wise. The collaboration brings together Arcadia's growing digital ecosystem and Random Play's extensive experience in entertainment, film, and helping people discover their next favorite thing to watch.",

            "While the partnership represents an exciting opportunity for the wider Arcadia platform, its initial focus will be Miru, Arcadia's anime-focused service. By combining Miru's digital experience with Random Play's knowledge of films and entertainment, both teams hope to make anime discovery more enjoyable, accessible, and significantly more dangerous to everyone's free time.",

            "As part of the collaboration, Belle will be contributing her enthusiasm for entertainment and her apparently endless supply of recommendations to Miru's content discovery initiatives. Her first official contribution was reportedly a list of 86 shows labeled 'ESSENTIAL WATCHING,' followed by a second list titled 'Actually, Start With These.'",

            "Wise will be supporting the organizational side of the partnership, helping explore improvements to content categorization, recommendations, and the overall viewing experience. According to sources familiar with the arrangement, he has already requested that Belle stop adding new titles to the planning documents faster than anyone can review them.",

            "The partnership will initially explore opportunities to improve anime discovery, highlight interesting titles, and introduce new ways for Miru users to find content that matches their interests. Future collaborations across the broader Arcadia ecosystem may also be considered, provided everyone survives the first round of recommendations.",

            "\"We're really excited to be working with Arcadia!\" Belle commented. \"Miru has so much anime to explore, and I already have a ton of ideas! Wise says we need a proper strategy first, but I'm pretty sure watching everything counts as research.\"",

            "Wise offered a slightly more structured perspective: \"We see a lot of potential in working with Arcadia, particularly through Miru. Our goal is to help people discover great entertainment without spending three hours deciding what to watch. Belle is currently making that goal somewhat difficult.\"",

            "Negotiations reportedly took place at Random Play, where Arcadia representatives arrived expecting a routine business meeting and instead received a detailed presentation on why several fictional characters deserved their own dedicated recommendation categories. The agreement was eventually finalized after an extended discussion about watchlists, snacks, and whether skipping an anime opening should be considered a criminal offense.",

            "Although the full details of the partnership remain confidential, both organizations have expressed enthusiasm about the opportunities ahead. Arcadia looks forward to working with Random Play to further develop Miru's entertainment experience while exploring new possibilities for collaboration across its platform.",

            "As for whether this partnership will finally help users clear their anime backlogs, neither Arcadia nor Random Play was willing to make such an ambitious promise.",

            "Belle, however, has already submitted another recommendation list."
        ]
    }
]