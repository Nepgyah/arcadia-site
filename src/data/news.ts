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
        slug: "thank-you-2026",
        title: "Thank You for 2026: A Message from the Arcadia Team",
        date: "2026-12-31",
        images: [
            {
                src: "thank-you.jpg",
                caption: "Thanks from the D2X Kivotos Division"
            },
            {
                src: "astral-thanks.webp",
                caption: "Thanks from the D2X AE Division"
            },
        ],
        paragraphs: [
            "To all the Arcadia users and visitors, this is Miporin, the main developer behind the D2X and Arcadia solutions. If you have come across this message exploring the websites and projects I have been working on, I want to give you a true heartfelt thank you.",
            "Though this is a personal project, I have truly enjoyed the all the the time i have spent designing, planning and implementing for D2X and Arcadia. This year this mega project was able to hit its first major milestones of a proper official deployment, something I didn't achieve before on my own. To be able to have a real, tangile online url and to not only visit them myself but also share with friends and family was one of the most gratifying things i've felt since starting my developer career",
            "Since you actually came across this message, I will keep it short with one final message. In todays world, especially with this encroachment of AI, I fully intent to build Arcadia with a sense of pride. Not only as a solo developer, but as a human being.",
            "Building this project so far helped me realized why I decided to dive into this industry. I wanted to build things and I wanted to bring concepts to reality, and though there is the struggle of figuring out solutions to reach those goals, thats what makes it fun. The gratification of thinking of a solution, implementing it, failing and fixing until it works. That is one of the greatest feelings in the world. And as I build Arcadia, I hope it not only becomes a super duper coding masterpiece but a beacon of human passion in a world where prompts can take all that passion away with a single click.",
            "So I want to say: thanks for coming along this year and I hope to see you around as I slowly but surely build the ultimate Otaku sanctuary!"
        ]
    },
    {
        slug: "random-play-partnership",
        title: "Arcadia Announces Strategic Partnership with Random Play",
        date: "2026-12-05",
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
    },
    {
        slug: "endfield-partnership",
        title: "Arcadia Announces Strategic Infrastructure Partnership with Endfield Industries",
        date: "2026-5-17",
        images: [
            {
                src: "thumbs-up.webp",
                caption: "The Endministrator's comments on the partnership"
            },
            {
                src: "dijiang.webp",
                caption: "Endfield Industries showcases its infrastructure with its orbit bound HQ: OMV Dijiang"
            },
            {
                src: "perlica.png",
                caption: "Perlica: Endfield industries' top administrator"
            }
        ],
        paragraphs: [
            "Arcadia is proud to announce a strategic partnership with Endfield Industries, the pioneering industrial organization operating across Talos-II. This collaboration marks an exciting milestone in Arcadia's continued development, bringing together our expanding digital ecosystem and Endfield Industries' expertise in large-scale engineering, automation, and resource management.",

            "As Arcadia continues to grow, so do the demands placed on its infrastructure. From supporting Miru's anime-focused services to preparing for future additions to the Arcadia ecosystem, maintaining reliable and scalable systems has become an increasingly important priority. Fortunately, our new partners have considerable experience building infrastructure in environments significantly more hostile than a production server.",

            "\"Endfield Industries has always focused on establishing reliable systems capable of supporting long-term development,\" commented Perlica. \"Arcadia presents an interesting opportunity to apply those principles to digital infrastructure. Although I must admit, their current resource management procedures leave considerable room for improvement.\"",

            "Under the agreement, Endfield Industries will provide technical consultation, infrastructure planning, and operational support to help Arcadia establish a stronger foundation for future expansion. Drawing upon its experience developing industrial networks across Talos-II, the organization will assist in improving resource allocation, system reliability, and long-term scalability.",

            "Central to the collaboration is Endfield Industries' expertise with the Automated Industry Complex, commonly known as the AIC. While originally designed to automate industrial production and resource processing, its underlying principles of efficiency, interconnected systems, and continuous operation have inspired several proposals for Arcadia's infrastructure architecture.",

            "\"The concept is relatively straightforward,\" explained an Endfield engineering representative. \"We identify the necessary resources, establish an automated production chain, and optimize the system until it operates at maximum efficiency. The fact that Arcadia's infrastructure is primarily digital should not present a significant obstacle.\"",

            "Early discussions reportedly included the possibility of adapting AIC-style automation to Arcadia's deployment pipelines, infrastructure monitoring, and service management. The proposal was received enthusiastically until Endfield engineers began requesting permission to install conveyor belts between the development team's workstations.",

            "\"We appreciate their enthusiasm,\" an Arcadia developer commented. \"But I'm not entirely convinced we need an industrial logistics network to deploy a Next.js application.\"",

            "Perlica has reportedly taken a particular interest in the initiative, emphasizing the importance of establishing dependable operational systems before pursuing large-scale expansion. Her preliminary assessment identified several opportunities for improvement, including better resource distribution, more efficient infrastructure management, and a concerning lack of standardized industrial safety procedures in Arcadia's server rooms.",

            "\"Before expanding operations, we need to ensure the existing infrastructure can support the additional demand,\" Perlica stated. \"I've also requested clarification on why their primary emergency recovery procedure is labeled 'turn it off and on again.'\"",

            "The Endministrator has also been consulted regarding the partnership's long-term infrastructure strategy. According to internal reports, the initial review consisted of examining Arcadia's architecture, requesting additional construction materials, and proposing an automated production facility capable of manufacturing replacement servers around the clock.",

            "When asked to comment on the proposal, the Endministrator reportedly responded, \"We can optimize this.\" No further explanation was provided, although several new construction blueprints appeared shortly afterward.",

            "One particularly ambitious proposal involved utilizing Originium-based energy infrastructure to support Arcadia's growing computational requirements. Although the concept was praised for its potential efficiency, Arcadia's engineering team has politely requested that all experimental power sources remain on Talos-II until further notice.",

            "\"Our current hosting provider seems to be doing fine,\" an Arcadia representative clarified. \"We'd prefer not to introduce an entirely new category of industrial hazard just to improve server uptime.\"",

            "Beyond infrastructure development, the partnership will explore opportunities to improve automation, operational resilience, and resource management across Arcadia's services. Endfield Industries' experience maintaining interconnected industrial systems provides a valuable perspective on the challenges of operating a growing digital platform.",

            "Miru is expected to be among the services benefiting from these improvements, with enhanced infrastructure supporting future development, platform stability, and the continued expansion of its anime-focused experience.",

            "\"So, if I understand correctly, the objective is to deliver entertainment content to users as efficiently as possible,\" an Endfield engineer remarked. \"In that case, we should begin by establishing additional logistics routes.\" The Arcadia team has since clarified that a content delivery network does not require physical transportation infrastructure.",

            "The collaboration has already produced several promising infrastructure proposals. However, Arcadia has declined an early recommendation to establish a dedicated mining outpost in Valley IV, citing concerns that acquiring raw materials from another planet may introduce unnecessary complexity into its existing hosting arrangements.",

            "\"It's a perfectly reasonable proposal,\" an Endfield representative reportedly insisted. \"We already have the necessary equipment. We simply need approval to begin extraction.\"",

            "Despite occasional differences in engineering philosophy, both organizations remain committed to building reliable systems capable of supporting ambitious long-term goals. By combining Arcadia's digital vision with Endfield Industries' industrial expertise, the partnership aims to establish an infrastructure foundation prepared for the challenges of tomorrow.",

            "Arcadia looks forward to working alongside Endfield Industries as we continue expanding our ecosystem, improving our services, and exploring new opportunities for technological innovation.",

            "Finally, we would like to reassure our users that Arcadia's services will remain accessible without requiring Originium, industrial machinery, or authorization from the Endministrator.",

            "The conveyor belts, however, are still under consideration."
        ]
    }
]