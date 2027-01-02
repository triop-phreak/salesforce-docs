---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8abfe9875de6c7d770a18db8f4fd94b94c092ed5f02e1553503fabda8ec19fed
title: Source Code Scanner on the Portal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/security-review-partner-security-portal-scanners.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-partner-security-portal-scanners.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 599215696ca614cd466f1f6ca4d1cab53ae7832310e7a23433ae2f2598662e90
products:
  - AppExchange
---

# Source Code Scanner on the Portal

To identify security vulnerabilities, we require that you run security scanning tools on your solution and all external endpoints that run independently of the Salesforce platform. he Partner Security Portal hosts the Source Code Scanner (Checkmarx).

|User Permissions Needed| |
|-----------------------|--|
|To access the Source Code Scanner (Checkmarx) on the Partner Security Portal:|Author Apex|

**tip:** We strongly recommend that you run security scans on your code and any connected endpoints throughout the development lifecycle. Run periodic scans and fix flagged issues as you go to prevent security vulnerabilities from piling up and creating more work for you later.

The Source Code Scanner (Checkmarx) checks Apex, Visualforce, and Lightning code, but doesn’t check external endpoints of a solution. To scan external endpoints, use any Dynamic Application Security Test (DAST) scanner that you prefer, such as ZAP, Burp Suite, HCL AppScan or WebInspect.

Just before you submit your solution, except for mobile clients and API solutions, run the Source Code Scanner in the Partner Security Portal. If your solution connects to any non-Salesforce domains, also run a DAST scan on the external endpoints. Include reports from your scans when you submit your solution for security review.

The Source Code Scanner (Checkmarx) is a static code analysis tool used to scan Apex, Visualforce, and Lightning code for security vulnerabilities. There are a few things to keep in mind when using this scanner.

-   You’re required to include Source Code Scanner (Checkmarx) scanner reports in any security review submission that includes a Salesforce package or component. They’re not required for mobile clients or API solutions.
-   Three runs per solution version are included in the security review fee. Consider running an alternative tool as you develop, such as the open-source PMD Source Code Analyzer, and the Source Code Scanner as you finalize your submission. Reserve your three runs to create the scanner report that you include in your security review submission.
-   If you want the flexibility and freedom to scan unpackaged code, or bypass scan limits and package linking requirements, purchase a license from Checkmarx.
-   Before you can scan a package version with the Source Code Scanner, you must link the version to an AgentExchange listing.

**See Also**  


-   [Create Your AgentExchange Listing](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-publish-listings.md)
-   [Test Your Entire Solution](https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-test-all.md)
-   [Zed Attack Proxy (ZAP)](https://www.zaproxy.org/)
-   [Burp Suite](https://portswigger.net/burp)

