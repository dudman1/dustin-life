import Link from "next/link";
import ArticleLayout from "@/app/components/ArticleLayout";
import { ARTICLES } from "@/lib/articles";
import { pageMetadata } from "@/lib/seo";

const article = ARTICLES.waitingPeriods;

export const metadata = pageMetadata({
  title: "Final Expense Insurance Waiting Periods, Explained | Dustin McCormick",
  description: article.description,
  path: article.path,
});

const sources = [
  {
    label: "New York State Department of Financial Services: Types of Policies",
    href: "https://www.dfs.ny.gov/consumers/life_insurance/types_of_policies",
  },
  {
    label: "Maryland Insurance Administration: A Consumer Guide to Life Insurance (PDF)",
    href: "https://insurance.maryland.gov/consumer/documents/publications/lifeinsurance.pdf",
  },
  {
    label: "Texas Department of Insurance: Life Insurance Guide",
    href: "https://tdi.texas.gov/pubs/consumer/cb018.html",
  },
  {
    label: "National Association of Insurance Commissioners: Life Insurance Buyer's Guide (PDF)",
    href: "https://content.naic.org/sites/default/files/publication-lig-lp-consumer-life.pdf",
  },
];

export default function WaitingPeriodsArticle() {
  return (
    <ArticleLayout article={article} sources={sources}>
      <p>
        Two final expense policies can have the same benefit amount and still work very differently in the first few
        years. One may pay the full amount from the day coverage begins. The other may pay only a limited amount if you
        die of an illness early on. That early stretch is usually called a waiting period, and it is one of the most
        important things to understand before you buy.
      </p>

      <h2>The three common designs</h2>
      <p>
        Companies use their own names for these, so go by what the policy says it pays, not by the label on the
        brochure.
      </p>
      <h3>Level benefit</h3>
      <p>
        The full benefit is payable from the first day the policy is in force, subject to the policy&apos;s terms. You
        answer health questions, and the insurer may also check prescription and medical records. This design is
        generally for people whose health fits the insurer&apos;s guidelines.
      </p>
      <h3>Graded or modified benefit</h3>
      <p>
        You still answer health questions, but the benefit for a death from natural causes is limited at first. Some
        policies return the premiums paid, often with interest or a set percentage added. Others pay part of the
        benefit in the early years and step up to the full amount. Two years is a common length, and some policies use
        three.
      </p>
      <h3>Guaranteed issue</h3>
      <p>
        There are no health questions, so a health condition will not get you turned down if you meet the age and state
        requirements. In exchange, you can usually expect a waiting period, a higher price for the same benefit, and a
        lower maximum amount.
      </p>

      <h2>What happens if someone dies during the waiting period?</h2>
      <p>
        It depends on the cause of death and the contract. For an illness, the beneficiary receives the limited amount
        the policy describes. For an accident, many policies pay the full benefit from the start, but each policy
        defines what counts as an accident. Read that definition, and ask about anything that is unclear.
      </p>

      <h2>A waiting period is not the same as the contestable period</h2>
      <p>
        Even a policy with a full benefit from day one usually has a contestable period, which is typically the first
        two years. If a death happens in that window, the insurer may review the application. If the answers were wrong
        or incomplete, it may be able to reduce or deny the claim.
      </p>
      <p>
        The best protection is an accurate application. Mention your conditions and medications even if you think they
        are minor, and read your answers before you sign. If an agent ever suggests leaving something out, stop there.
      </p>

      <h2>Why choose a policy with a waiting period?</h2>
      <p>
        For some people with serious health conditions, it may be the coverage that is available. That can still be a
        reasonable choice when you understand the early limits. But because these policies usually cost more than one
        with full health questions, it makes sense to first find out whether you qualify for a level benefit.
      </p>

      <h2>Be careful when replacing a policy</h2>
      <p>
        If you already have coverage, a new policy generally starts a new contestable period, and it may come with a
        new waiting period too. You will also be paying a price based on your current age. If you do decide to switch,
        keep the old policy until the new one has been issued and you have confirmed what it pays.
      </p>

      <h2>Questions to ask before you sign</h2>
      <ul>
        <li>Is the full benefit payable from the first day? If not, when does it begin?</li>
        <li>What exactly is paid for a death from illness in year one, year two, and year three?</li>
        <li>How does the policy define an accidental death?</li>
        <li>Did you check whether I qualify for a policy without a waiting period?</li>
        <li>What happens to the waiting period if I miss a payment and later reinstate the policy?</li>
        <li>How many days do I have to return the policy for a refund?</li>
      </ul>
      <p>
        That last one is often called the free look period. The length depends on your state and sometimes on whether
        you are replacing a policy. Ten days is common, and some states require longer. Use that time to find the page
        that describes the death benefit and check that it matches what you were told.
      </p>

      <h2>Where your state comes in</h2>
      <p>
        Insurance is regulated state by state. A design sold in one state may be unavailable in another, and the same
        product can have different terms. Your state insurance department can confirm the rules where you live and
        whether an agent or company is licensed there.
      </p>
      <p>
        Next: <Link href={ARTICLES.beneficiary.path}>how to choose a beneficiary and what a claim involves</Link>.
      </p>
    </ArticleLayout>
  );
}
