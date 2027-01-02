---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3a51dfb9ae3a309905559eefb3a0c6ad6393a317a6441fd91db8157336e9394
title: How the AgentExchange Security Review Works
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/security-review-how-it-works.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-how-it-works.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c57460b3fe51807ad37d9b21462aa1aa48a61ced9a91e2151bce7772f90e505e
products:
  - AppExchange
---

# How the AgentExchange Security Review Works

The security review process is a combination of enforcement mechanisms paired with personalized advice and tools. Before initiating an AgentExchange security review, perform your own testing and gather the materials that help us assess the security of your solution. During a review, our Product Security team attempts to identify security vulnerabilities in your solution. Throughout the process, you can get guidance tailored to your solution. Connect with security review team members during their office hours.

**note:** To distribute managed packages, Salesforce Platform API solutions, or Marketing Cloud Engagement API solutions on AgentExchange, they must pass our security review.

**important:** You can submit a patch version of your solution for review, but we don't recommend it. With patches, security review inheritance is limited. To maximize inheritance, submit only major and minor versions, such as 1.0.0 and 1.1.0. Learn more in [Listing Readiness for Managed Packages](https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-listing-readiness.md).

The security review process has five stages.

-   You submit a solution.
-   The submission is verified.
-   If the submission is valid, it’s added to the Product Security team’s queue.
-   The submission is tested.
-   You’re notified of the results.

![The security review process has five stages: a partner submits a solution, the submission is verified, the submission is added to the Product Security team’s review queue, the submission is tested and validated, and the partner is notified of the results.](https://developer.salesforce.com/docs/media/security_review_process.png)

## Ensure That You’re Ready to Start

Knowing when you’re ready for a security review is as important as how it works. You’re ready to submit a solution for security review after you:

-   Secure your solution according to industry best security standards.
-   Enroll your solution in the AgentExchange ISV Track.
-   Certify that your solution is [Lightning Ready](https://partners.salesforce.com/s/education/general/Lightning_Ready?language=en). All new solutions submitted for security review must be Lightning Ready.
-   In the AgentExchange Partner Console, connect your packaging org to the AgentExchange Partner Console.
-   In the AgentExchange Partner Console, create a provider profile.

## Test Your Solution

Run automated scanning tools and manually test your solution throughout the solution development lifecycle. Security scanning tools provide only first-pass, though useful, insights into solution vulnerabilities. To find vulnerabilities that automated scanning tools don’t detect, also manually test your solution.

**tip:** We strongly recommend that you test your code throughout the development lifecycle. If you defer testing and remediation, you’re likely to encounter a larger accumulation of issues and greatly delay your time to market.

In your development process, we recommend that you scan your code with Salesforce Code Analyzer, a unified tool for source code analysis. Code Analyzer supports multiple engines: PMD, PMD Copy Paste Detector, ESLint, RetireJS, and Salesforce Graph Engine. Graph Engine is useful to identify create, read, update, delete, and field-level security (CRUD/FLS) violations in your code.

After you finish developing your solution, perform another round of manual testing and run the automated scanning tools that Product Security requires. The type of scans that you’re required to run depends on the architecture of your solution.

On the [Partner Security Portal](https://security.my.salesforce-sites.com/sourcescanner/), you can access the Source Code Scanner, sometimes referred to as the Checkmarx scanner.

Before you submit your solution for review, address all security issues that you find with your manual testing and the scanning tools. Either fix the code or document how flagged issues are false positives. A false positive is an issue that appears to pose a security risk but doesn’t.

Test your solution before you submit it and you’re much more likely to pass the review the first time. Applicants who don’t test beforehand rarely pass and must resubmit after addressing security vulnerabilities identified during a review. Resubmitting significantly delays the solution publishing process.

## Gather the Required Materials for Security Review Submission

Assemble the materials that Product Security needs to perform a thorough manual review. For most submissions, you’re required to provide a Developer Edition org with the version of the solution that you intend to distribute installed and the solution documentation. The security review team uses the Developer Edition org as the solution test environment. The org and documentation aren’t required for Marketing Cloud apps. Other required materials vary by solution type.

**tip:** You’re likely to have questions as you prepare for a security review and at other points during or after a security review. To discuss your concerns and get answers to your questions, visit the [Partner Security Portal](https://security.my.salesforce-sites.com/sourcescanner/) and schedule an office hours appointment. For help with submitting your solution for review, schedule an appointment with the Security Review Operations team. To troubleshoot issues in your solution that were identified during a review, make an appointment with the Product Security team.

## Submit Your Solution for Review

After you complete testing and gather the materials required for your submission, you’re ready to submit your solution for an AgentExchange security review. Use the security review submission interface to share your solution and required materials and to pay the security review fee. If you plan to distribute your solution for free, you don’t pay the fee. Starting on October 30, 2026, after you pay, click **View Receipt** to open and download the receipt.

After you submit everything, expect these turnaround times.

**important:** The time frames are estimates. Several factors affect the actual duration of your review, such as the completeness of your submission, and the total volume of submissions.

|Security Review Stage|Typical Time Frame|
|---------------------|------------------|
|Security Review Operations verifies that your submission is ready to review. A submission is ready to review if it includes everything required to test the security of your solution.|1–2 weeks|
|Product Security tests your solution for the first time.|3–4 weeks|
|Product Security tests a resubmission of a solution that wasn’t approved previously and that shows progress in fixing security vulnerabilities.|2–3 weeks|

## Security Review Fee Waived for Free Listings

Your security review fee is waived if your package or solution is linked to exactly one AgentExchange listing, and that listing is both free to customers and Business Approved. For packages, Salesforce checks every listing linked to the package ID across all versions. If the package has a single Free and Business Approved listing, every version qualifies for a free review.

This one-to-one rule also applies to non-package solutions, such as Platform APIs and Marketing Cloud Engagement APIs. Your listing's visibility doesn't affect your eligibility.

Manage your linked listings carefully because Salesforce evaluates eligibility when you submit. If your listing's pricing model changes from Free to paid or freemium, you pay the standard fee.

If you're eligible for a fee waiver but the system prompts you to pay, check your linked listings. If more than one listing is linked to your package or solution, the fee isn't waived. Unlink the extra listings before you submit. If you still think you're eligible to have the fee waived, contact Salesforce Partner Support.

## Follow Up on the Security Review Report

When the security review is complete, you receive a report informing you that your submission is approved or not approved for public listing on AgentExchange.

-   Approved: You can publicly list your solution on AgentExchange and distribute it to customers immediately.
-   Not Approved: The security review team detected security issues in your solution. You can’t list your solution on AgentExchange or distribute it to customers.

If your solution isn’t approved, the report includes information about the types of security issues that we detected. Keep in mind that the security review is a black-box, time-limited process. We can’t list every instance of a security issue, and sometimes we don’t initially detect all issue types. Interpret the security review findings as representative examples of the types of issues you must fix. Then diligently find and fix all instances of each issue across your entire solution.

Address all detected security issues. Rerun the required automated scanning tools to generate reports for your revised solution. Then resubmit your revised solution with the updated scan reports.

**See Also**  


-   [Connect Your Partner Business Org to the AgentExchange Partner Console](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-publish-organizations.md)
-   [Create a Company Profile for Your AgentExchange Business](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-publish-profile.md)
-   [Create Your AgentExchange Listing](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-publish-listings.md)
-   [Partner Security Portal](https://security.secure.force.com/sourcescanner/)
-   [Lightning Ready for AgentExchange Partners (ISV)](https://partners.salesforce.com/s/education/general/Lightning_Ready?language=en)
-   [AgentExchange Security Review Fees, Waivers, and FAQs](https://help.salesforce.com/s/articleView?id=005467094&type=1)
-   [Log In to the Partner Security Portal](https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-partner-security-portal-set-up-login.md)

