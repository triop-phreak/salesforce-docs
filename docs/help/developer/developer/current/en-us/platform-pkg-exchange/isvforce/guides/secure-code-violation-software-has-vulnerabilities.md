---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9af5ca1100fadfd5286489e11994be69a32c2a917279724c98112f1484ee0685
title: Using Software That Has Known Vulnerabilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-violation-software-has-vulnerabilities.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-violation-software-has-vulnerabilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af6abc8576dabbc90524a91194d6c220af085f10dd40062f40dd4ed2d0a349e2
products:
  - AppExchange
---

# Using Software That Has Known Vulnerabilities

Using software that has documented common vulnerabilities and exposures (CVE) related to your use cases is a security vulnerability. If your solution has known vulnerabilities, test and deploy security patches as soon as they’re available. If your solution uses software that has CVE-documented vulnerabilities unrelated to your use cases, prepare false positive documentation.

Hackers are quick to attack disclosed software vulnerabilities. Most vendors provide patches or updates for vulnerabilities discovered in their software. To find out if your solution uses software with known vulnerabilities, check the [Common Vulnerabilities and Exposures (CVE) database](https://www.cvedetails.com/).

Apply all patches or updates related to your solution’s use cases. If the vulnerabilities are unrelated to your use cases, and you’re preparing the solution for the AgentExchange security review, document them as false positives. Explain why it's safe for your solution to use the vulnerable software. Our security review team uses this information when deciding whether to approve the software for use in your solution. Learn more in [False Positives](https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-false-positives.md).

