interface props {
    headline: string,
    link: string
}

export default function LatestNews({headline, link}: props) {

    return (
        <div id="latest-news">
            <a href={link}>{headline}</a>
        </div>
    )
}