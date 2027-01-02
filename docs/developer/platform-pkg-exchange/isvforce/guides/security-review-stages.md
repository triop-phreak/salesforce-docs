---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 885924e0fcc174f9e5bf0e31c4304f4cb21870ee7d7b15d9b2c1cdd371814f2d
title: AgentExchange Security Review Stages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/security-review-stages.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-stages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6aada84707dbd9b2823be4e4b1d58cc1b230b014dc96a15c71fff2605db6e533
products:
  - AppExchange
---

# AgentExchange Security Review Stages

The AgentExchange security review is a four-stage process. As a partner, it’s important for you to understand what the stages are, what happens during each one, and to know which stage your review is in.

The AgentExchange security review officially begins when you start saving information in the security review wizard, the tool used to submit solutions for security review. It ends when the review teams complete testing and share the results with you. A lot happens in between. There are four stages in a security review.

-   Prepare & Submit: During this stage, you use the security review wizard to enter all required information and submit your solution for review.
-   Submission Verification: We received your submission. The Security Review Operations team is assessing everything that you included in your submission. If the submission contains all the required information, we can start testing, If not, feedback about what’s missing is posted to the wizard’s Overview page.
-   Testing: Product Security is testing your solution.
-   Done: The review is complete. Details are posted to the wizard’s Overview page.

To see which stage your review is in, check the tracker on the Overview page in the security review wizard. Each tile in the indicator represents one of the four stages in an AgentExchange security review.

![The checkmark icon is a green circle with a white checkmark on it.](https://developer.salesforce.com/docs/media/security_review_status_tracker.png)

The tiles are color-coded, giving you a clue about the progress of each stage.

-   Seeing a green background and checkmark symbol ![The checkmark icon is a green circle with a white checkmark on it.](https://developer.salesforce.com/docs/media/security_review_tracker_checkmark_icon.png) ? The stage is complete.
-   A blue background with an information symbol ![The information symbol is a blue circle with a white letter i on it.](https://developer.salesforce.com/docs/media/security_review_tracker_info_icon.png) means it’s the current stage.
-   An orange background and warning symbol ![The warning icon is an orange circle with a reverse arrow on it.](https://developer.salesforce.com/docs/media/security_review_tracker_warning_icon.png) indicates that a problem occurred during the stage.
-   A red background and an error symbol ![The error icon is a white circle with a white line through it on a red background.](https://developer.salesforce.com/docs/media/security_review_tracker_error_icon.png) indicates that a failure occurred.
-   A grayed-out tile means the stage hasn’t started.

This flowchart provides and overview of the process and shows the tasks that occur in each stage.

![A diagram of the security review process showing the flow for initial reviews, resubmissions, follow-up reviews, and re-reviews](https://developer.salesforce.com/docs/media/security_review_process_flow.png)

This table summarizes the tasks that are performed during each stage, who’s responsible for completing them, and their possible outcomes.

<sfdocstbl><table><caption>Table 1. Security Review Stages</caption><col /><col /><col /><thead><tr><th>Stage</th><th>Substage</th><th>What it Means</th></tr></thead><tbody><tr><td>Prepare & Submit</td><td>Complete all the steps, then submit your solution for review.</td><td><p>This is the default stage before you submit a review. In this stage, you provide all the information that we need to test the security posture of your solution.</p> <p>You don’t have a review status until you submit the review.</p></td></tr><tr><td> </td><td>We received your submission</td><td><p>You submit your solution for review. Security Review Operations received the request but hasn’t started processing it.</p> <p>We set the review status to Submitted. No action is needed from you.</p></td></tr><tr><td>Submission Verification</td><td>We're checking that your submission includes all required materials.</td><td><p>Security Review Operations is assessing everything that you included in your submission. Their goal is to ensure that they have everything required to start testing the security of your solution.</p> <p>The review status is Submitted. No action is needed from you.</p></td></tr><tr><td> </td><td>Your submission is ready to test.</td><td><p>We have all the materials required to test your solution. We notified the Product Security team that your solution is ready to test.</p> <p>When Product Security starts testing, your review advances to the next stage, Testing.</p> <p>The review status is Submitted. No action is needed from you.</p></td></tr><tr><td> </td><td>We returned your submission. Review the feedback, update your submission, and resubmit.</td><td><p>The Security Review Operations team returned your submission because it’s missing something that we need for testing, such as valid test environment credentials or external components. Processing is paused until we receive the outstanding items.</p> <p>We set the review status to Returned and post feedback to the security review wizard’s Overview page. Address the feedback and resubmit the same review. There’s no charge to resubmit a returned submission.</p></td></tr><tr><td>Testing</td><td>We're testing the security of your solution.</td><td><p>Product Security started the technical testing of your solution. The review status is Submitted. No action is needed from you.</p></td></tr><tr><td> </td><td>We returned your submission. Review the feedback, update your submission, and resubmit.</td><td><p>During testing, Product Security discovered an issue with your submission that prevents them from fully testing your solution.</p> <p>The Product Security team returned your submission and set the review status to Returned.</p> <p>The reason your review was returned is shown on the security review wizard’s Overview page. Address the feedback and resubmit the same review. There’s no charge to resubmit a returned submission.</p></td></tr><tr><td> </td><td>Your solution didn't pass.</td><td><p>Product Security finished testing, and found security vulnerabilities. Your solution didn't pass. The review status is set to Failed.</p> <p>Go to the Overview page in the security wizard, download your security review report, and review the findings. Address the issues in the report by remediating code, documenting false positives, or both.</p> <p>If you have to remediate code, you must create another API solution or managed package version and start a new review. There’s a fee to retest a remediated solution.</p> <p>If you have to report false positives but don’t have to remediate code, you can add false-positives documentation to the failed review and resubmit. There’s no fee to have us evaluate false positives.</p></td></tr><tr><td> </td><td>Your security review is complete.</td><td><p>Product Security finished testing the security of your solution and found no security issues.</p> <p>The review status is Submitted. No action is needed from you. Your review automatically advances to the next stage, Done.</p></td></tr><tr><td>Done</td><td>Congratulations! Your solution passed.</td><td><p>The review status is set to Passed. You’re one step closer to listing your solution on AgentExchange.</p></td></tr><tr><td>Expired</td><td>Your security review expired.</td><td><p>Expired is an unofficial fifth stage and a review status. It applies to solutions that, after passing a review, no longer meet the criteria for distribution on AgentExchange. A security review can expire for various reasons, such as unpaid revenue sharing. The review status is set to Expired.</p> <p>If the expired review is for a solution that’s linked to a public listing, we remove the listing from AgentExchange, but you can relist. Work with your account manager to understand why your review expired. Address all issues, then relist.</p></td></tr></tbody></table></sfdocstbl>
