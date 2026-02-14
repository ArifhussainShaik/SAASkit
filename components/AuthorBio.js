import Image from "next/image";
import Link from "next/link";

const AuthorBio = ({ author }) => {
  return (
    <div className="flex items-start gap-4 py-4">
      <Link href={`/blog/author/${author.slug}`}>
        <Image
          src={author.avatar}
          alt={`${author.name} avatar`}
          width={60}
          height={60}
          className="rounded-full object-cover"
        />
      </Link>
      <div className="flex-1">
        <Link
          href={`/blog/author/${author.slug}`}
          className="font-semibold text-base-content hover:underline transition-colors"
        >
          {author.name}
        </Link>
        {author.job && (
          <p className="text-sm text-base-content/60 mb-2">{author.job}</p>
        )}
        <p className="text-sm text-base-content/80 leading-relaxed mb-3">
          {author.description}
        </p>
        {author.socials && author.socials.length > 0 && (
          <div className="flex gap-3">
            {author.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base-content/60 hover:text-primary transition-colors"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthorBio;
