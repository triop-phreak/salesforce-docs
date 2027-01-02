---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28498840dbbfc10549d5af3d4524782ebb7bdd7a73710248e5c0cee20da764df
title: Submit Your Solution for a Follow-Up AgentExchange Security Review
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/security-review-submit-followup.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-submit-followup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2af62f940b2355eee919c018e9fcdffc0c8f16c0344778d64abbc8b7d2d25e15
products:
  - AppExchange
---

# Submit Your Solution for a Follow-Up AgentExchange Security Review

The security review of your solution is complete, but our security team found security vulnerabilities. Your solution isn’t approved for distribution on AgentExchange. It’s not the result that you hoped for, but you’re in good company. Many solutions don’t pass on the first try. Fix the vulnerabilities, and submit your solution for a follow-up review.

The security review report lists the types of security vulnerabilities that Product Security found. For each vulnerability type, the report includes:

-   A specific example from your solution
-   Steps to reproduce the issue
-   Links to documentation or comments about how to fix the issue

Our goal is to find as many different types of vulnerabilities as possible, but keep in mind that the security review is a black-box, time-limited process. We can’t always list every instance of a security vulnerability, and it’s possible that we don’t initially detect all issue types. Interpret the security review findings as representative examples of the types of issues you must fix. Unless otherwise noted in the report, you’re required to fix all classes of issues across the entire solution.

We’re available to help you analyze the findings and troubleshoot security vulnerabilities. Schedule a technical office hours appointment on the [Partner Security Portal](https://sfdc.co/portal).

As you revise your solution, fix only the security issues discovered in the review and the code in the existing package. If you make other revisions, such as functionality changes, we require that the revised solution goes through an initial security review. That’s also the case if you spin up a new package for the revised code.

**important:** If the package ID and namespace don’t change, your resubmission qualifies for a follow-up review.

After you fix the solution, collect the materials necessary for us to complete a follow-up review. Rerun the required scanner tools on your revised solution and generate updated scan reports. If you fixed issues in your managed package, provide updated Source Scanner results. If you fixed issues detected on an external endpoint, provide updated Dynamic Application Security Test (DAST) scan reports. If applicable, [document your responses to false positives](https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-document-responses.md).

For more details about what to submit, see [Required Materials for Security Review Submission](https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-required-materials.md).

**See Also**  


-   [Document Your Responses to False Positives](https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-document-responses.md)
-   [Required Materials for Security Review Submission](https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-required-materials.md)

