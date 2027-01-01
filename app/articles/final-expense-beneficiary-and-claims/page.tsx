import Link from "next/link";
import ArticleLayout from "@/app/components/ArticleLayout";
import { ARTICLES } from "@/lib/articles";
import { pageMetadata } from "@/lib/seo";

const article = ARTICLES.beneficiary;

export const metadata = pageMetadata({
  title: "Final Expense Insurance Beneficiaries and Claims | Dustin McCormick",
  description: article.description,
  path: article.path,
});

const sources = [
  {
    label: "National Association of Insurance Commissioners: What Should I Know About Life Insurance Beneficiaries?",
    href: "https://content.naic.org/article/consumer-insight-what-know-about-life-insurance-beneficiaries",
  },
  {
    label: "National Association of Insurance Commissioners: Learn How to Use the Life Insurance Policy Locator",
    href: "https://content.naic.org/article/learn-how-use-naic-life-insurance-policy-locator",
  },
  {
    label: "Texas Department of Insurance: Life Insurance Guide",
    href: "https://tdi.texas.gov/pubs/consumer/cb018.html",
  },
  {
    label: "Washington State Office of the Insurance Commissioner: Filing a Life Insurance Claim",
    href: "https://www.insurance.wa.gov/insurance-resources/life-insurance/filing-life-insurance-claim",
  },
];

export default function BeneficiaryArticle() {
  return (
    <ArticleLayout article={article} sources={sources}>
      <p>
        A final expense policy is meant to make a hard week easier. Whether it does often comes down to two simple
        things: who you named as beneficiary, and whether that person knows the policy exists.
      </p>

      <h2>Who should you name?</h2>
      <p>
        The beneficiary is the person or organization that receives the death benefit. With most individual policies,
        that person decides how the money is used. They are generally not required to spend it on the funeral, even if
        that was your reason for buying the policy. So a good question is: who will actually be handling the
        arrangements, and do I trust them to follow my wishes?
      </p>
      <p>
        You can usually name more than one person and give each a percentage. If you do, remember that one of them may
        need to pay the funeral home before the others have filed their paperwork.
      </p>

      <h2>Name a backup</h2>
      <p>
        A contingent beneficiary receives the benefit if the first person has died. If no named beneficiary is living,
        the money is often paid to your estate. That can mean a court process, more waiting, and claims from creditors
        before your family sees it. Adding a backup takes one line on the form.
      </p>

      <h2>Situations that need extra care</h2>
      <h3>Children under 18</h3>
      <p>
        Insurers generally will not pay a minor directly. A trust or a custodian arrangement may work, and the options
        depend on your state. If the money is for a young grandchild, speak with an attorney about how to set it up.
      </p>
      <h3>Divorce and remarriage</h3>
      <p>
        Do not assume a divorce or a new will changes your policy. The beneficiary form usually controls who is paid.
        Some states have laws that cancel a former spouse&apos;s designation in certain cases, and others do not. In some
        states a current spouse may also have rights to part of the benefit. Update the form yourself and ask for
        written confirmation.
      </p>
      <h3>A funeral home as beneficiary</h3>
      <p>
        This is sometimes suggested. Before agreeing, ask what happens to any money left over and what happens if you
        move or change your mind. Naming a person you trust keeps more options open. Here is{" "}
        <Link href={ARTICLES.prepaidFuneral.path}>how that compares with a prepaid plan</Link>.
      </p>

      <h2>What to tell your beneficiary now</h2>
      <p>You do not have to discuss every detail. They do need to know:</p>
      <ul>
        <li>That the policy exists, and the name of the insurance company</li>
        <li>The policy number and the benefit amount</li>
        <li>Where the policy is kept</li>
        <li>Who to call, such as the company or your agent</li>
        <li>What kind of arrangements you would like</li>
      </ul>
      <p>
        Check your beneficiaries once a year, and after any marriage, divorce, birth, or death in the family. Confirm
        that names, addresses, and phone numbers are still right.
      </p>

      <h2>How a claim usually works</h2>
      <ul>
        <li>
          <strong>Contact the insurer.</strong> The beneficiary calls the company or the agent, reports the death, and
          asks for the claim form.
        </li>
        <li>
          <strong>Get death certificates.</strong> The insurer will ask for one, often a certified copy. The funeral
          home can usually help order them. Other accounts may need copies too.
        </li>
        <li>
          <strong>Send the form.</strong> If there is more than one beneficiary, each one normally completes a separate
          form.
        </li>
        <li>
          <strong>Choose how to be paid.</strong> There may be a choice between one payment and an account held with the
          insurer. Ask how each works before deciding.
        </li>
      </ul>
      <p>
        Keep copies of everything. Time limits for paying claims are set by each state. A claim can take longer if the
        death happened in the first two years, because the insurer may review the original application. The article on{" "}
        <Link href={ARTICLES.waitingPeriods.path}>waiting periods</Link> explains why.
      </p>

      <h2>If the funeral home needs payment first</h2>
      <p>
        Funeral bills may be due before the claim is paid. Some funeral homes accept an insurance assignment, which
        means the insurer pays them directly from the benefit and the rest goes to the beneficiary. Not every funeral
        home or insurer does this, and there may be a fee. Ask about it before signing a contract.
      </p>

      <h2>If nobody can find the policy</h2>
      <p>
        The National Association of Insurance Commissioners runs a free Life Insurance Policy Locator. A family member
        submits details from the death certificate, and participating insurers check their records. If a policy
        is found and that person is the beneficiary, the company contacts them directly. It is a useful backup, but telling someone today is simpler.
      </p>

      <h2>A short checklist</h2>
      <ul>
        <li>One primary beneficiary who will handle things, named by full legal name</li>
        <li>At least one backup</li>
        <li>No minor child named directly without a plan in place</li>
        <li>Policy details shared with someone you trust</li>
        <li>A yearly reminder to review it all</li>
      </ul>
    </ArticleLayout>
  );
}
