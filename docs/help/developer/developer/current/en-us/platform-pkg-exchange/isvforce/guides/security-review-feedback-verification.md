---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 746f447bfeed78cf5e0dae33b57f3d389445bddac60e919e073c6024b1b84088
title: Feedback About Submission Verification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/security-review-feedback-verification.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-feedback-verification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e6a01f96167d10228ed31f09b1c2811ccc6eb8905cb891bedaca2cd83c7f508
products:
  - AppExchange
---

# Feedback About Submission Verification

During the submission verification stage, we check that your security review submission includes everything necessary to start technical testing. Feedback during this stage falls into three categories.

-   Credentials and test environments: There’s an issue with an org or test environment in your submission, such as expired authentication credentials or an invalid access URL for a web app or service. Check the information entered on the Provide Environments step in the security review wizard. Update as needed.
-   Documentation: A required document, such as false-positives documentation, is missing from your submission. To revise what you included, go to the Upload Documentation step in the security review wizard.
-   Orgs and packages: Something’s not quite right with an org or package in your submission. Perhaps you submitted a packaging org instead of a test org or the test org contains a different package version than the one you submitted. Review the feedback and address all action items.

When the review team posts verification feedback, you have options for how to proceed. In most cases, you must update your submission then resubmit for review. At other times, the best path forward isn’t clear. Check the What happens next? (1) and Opportunities (2) sections of the page for guidance. If you disagree with any of the verification feedback, request a second look (3).

![A screenshot of the security review wizard’s Overview page highlighting the What happens next?, Opportunities, and second look sections](https://developer.salesforce.com/docs/media/security_review_overview_returned.png)

**See Also**  


-   [Create Your AgentExchange Listing](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-publish-listings.md)

