import Link from "next/link";
import SiteChrome from "@/app/components/SiteChrome";
import { ARTICLE_LIST } from "@/lib/articles";
import { pageMetadata } from "@/lib/seo";
import styles from "@/app/dustinlife-v2.module.css";

export const metadata = pageMetadata({
  title: "Final Expense Insurance Articles | Dustin McCormick",
  description:
    "Plain-language articles on final expense insurance: waiting periods, prepaid funeral plans, beneficiaries, and claims.",
  path: "/articles",
});

export default function ArticlesPage() {
  return (
    <SiteChrome stickyCtaHref="/final-expense#get-quote" stickyCtaLabel="Get My Free Quote">
      <main className={styles.main}>
        <div className={styles.wrap}>
          <article className={styles.legalArticle}>
            <h1>Final expense insurance articles</h1>
            <p>Plain answers to questions worth settling before you buy a policy. Read at your own pace.</p>
            {ARTICLE_LIST.map((article) => (
              <section key={article.path}>
                <h2>
                  <Link href={article.path}>{article.title}</Link>
                </h2>
                <p>{article.description}</p>
              </section>
            ))}
          </article>
        </div>
      </main>
    </SiteChrome>
  );
}
