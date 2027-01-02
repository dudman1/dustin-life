import Link from "next/link";
import ArticleLayout from "@/app/components/ArticleLayout";
import { ARTICLES } from "@/lib/articles";
import { pageMetadata } from "@/lib/seo";

const article = ARTICLES.prepaidFuneral;

export const metadata = pageMetadata({
  title: "Final Expense Insurance vs. a Prepaid Funeral Plan | Dustin McCormick",
  description: article.description,
  path: article.path,
});

const sources = [
  {
    label: "Federal Trade Commission: Planning Your Own Funeral",
    href: "https://consumer.ftc.gov/articles/planning-your-own-funeral",
  },
  {
    label: "Federal Trade Commission: The FTC Funeral Rule",
    href: "https://consumer.ftc.gov/articles/ftc-funeral-rule",
  },
  {
    label: "Alaska Division of Insurance: Burial Insurance",
    href: "https://www.commerce.alaska.gov/web/ins/Consumers/Life/BurialInsurance.aspx",
  },
  {
    label: "Texas Department of Insurance: Life Insurance Guide",
    href: "https://tdi.texas.gov/pubs/consumer/cb018.html",
  },
];

export default function PrepaidFuneralArticle() {
  return (
    <ArticleLayout article={article} sources={sources}>
      <p>
        Both of these are ways to plan ahead for funeral costs, and they are easy to confuse. The simplest way to
        separate them is to ask what your family ends up with. With final expense insurance, a person you choose
        receives money. With a prepaid funeral plan, a funeral home owes specific goods and services.
      </p>

      <h2>How final expense insurance works here</h2>
      <p>
        Final expense insurance is a small permanent life insurance policy. You pay premiums, and when you die the
        insurer pays the benefit to your beneficiary. That person can generally use it for any funeral home, for
        medical bills, for travel, or for anything else. Nothing ties the money to one provider.
      </p>
      <p>That flexibility has trade-offs:</p>
      <ul>
        <li>The benefit is a set amount. It usually does not rise because funeral prices did.</li>
        <li>You generally need to keep paying premiums for the policy to stay in force.</li>
        <li>
          Over many years, the total you pay can come to more than the benefit. Ask when that point would arrive.
        </li>
        <li>
          Some policies limit what they pay in the first few years. See{" "}
          <Link href={ARTICLES.waitingPeriods.path}>how waiting periods work</Link>.
        </li>
        <li>Your beneficiary makes the spending decisions, so choose someone who knows your wishes.</li>
      </ul>

      <h2>How a prepaid funeral plan works</h2>
      <p>
        A prepaid plan, also called a preneed plan, is a contract with a funeral home or cemetery. You select the
        arrangements now and pay in full or over time. Depending on the state and the contract, the money may go into a
        trust or buy a life insurance policy whose benefit is assigned to the funeral home.
      </p>
      <p>
        The main appeal is that decisions are made in advance, which can spare your family from making them in a hard
        week. Some contracts also lock in the price of the items you choose. Others do not, and your family could owe
        the difference. Look for the words &ldquo;guaranteed&rdquo; or &ldquo;non-guaranteed&rdquo; price, and ask which
        items each one covers.
      </p>

      <h2>State protections are uneven</h2>
      <p>
        State law governs prepaid funeral money, and the Federal Trade Commission notes that protection varies widely.
        Some states offer little. Before you pay, ask your state&apos;s funeral board, attorney general, or insurance
        department who oversees these contracts and what happens to your money if the business closes.
      </p>

      <h2>Which one fits which situation?</h2>
      <h3>A prepaid plan may suit you if</h3>
      <ul>
        <li>You know the funeral home you want and expect to stay in the area.</li>
        <li>You want the details settled and written down.</li>
        <li>You have read how the money is held and are comfortable with the cancellation terms.</li>
      </ul>
      <h3>Final expense insurance may suit you if</h3>
      <ul>
        <li>You want your family to choose the provider, or you may move.</li>
        <li>You want money available for more than the funeral itself.</li>
        <li>You would rather spread the cost over time, and the premium fits your budget for the long run.</li>
      </ul>
      <h3>You may not need either if</h3>
      <p>
        You have enough set aside, and the person handling things can reach it quickly. Savings have no health
        questions and no premiums. Existing life insurance may already cover this too, so check what you have first.
      </p>

      <h2>Questions to ask before you prepay</h2>
      <ul>
        <li>Exactly which goods and services are included, and which are not?</li>
        <li>Is the price of each item guaranteed?</li>
        <li>Where is my money held, and who earns the interest?</li>
        <li>Can I cancel, and how much would I get back?</li>
        <li>What happens if I move, or die while away from home?</li>
        <li>What happens if the funeral home is sold or closes?</li>
      </ul>

      <h2>Compare prices either way</h2>
      <p>
        Under the federal Funeral Rule, funeral homes must give you prices over the phone when you ask, and an itemized
        price list to keep when you visit to discuss arrangements. You can choose individual items instead of a
        package. A few calls will give you local numbers, which are more useful than any national average when you are
        deciding how much to set aside.
      </p>
      <p>
        If you receive Medicaid or other benefits with asset limits, or may apply for them, check with the agency
        before you buy either one. The treatment of policies and prepaid plans depends on the program and the state.
      </p>

      <h2>Whatever you choose, tell someone</h2>
      <p>
        A plan only helps if your family knows about it. Tell them what you have, who it is with, and where the papers
        are. Otherwise they could end up paying for something you already paid for.
      </p>
    </ArticleLayout>
  );
}
