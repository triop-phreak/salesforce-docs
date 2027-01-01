---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a705f705a54f883d0dbcdc640abd17fcdf1cb583facc1d62989ee2ea8ad2e60
title: Open Redirect Vulnerabilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/secure-coding/guides/secure-coding/secure-coding-arbitrary-redirect.md
canonical_url: https://developer.salesforce.com/docs/platform/secure-coding/guide/secure-coding-arbitrary-redirect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d1632ba61da12c0491d4a347319b8dd78309ceaca85d4d69299501c05c6182f
products:
  - Security
---

# Open Redirect Vulnerabilities

Learn how to protect your app from open redirect vulnerabilities.

## Understand Open Redirect Vulnerabilities

Apps that navigate or redirect without authenticating the destination are exposed to open redirect vulnerabilities. Attackers exploit this behavior to control and redirect users from a trusted Salesforce domain to a malicious external site, often as part of a phishing campaign, credential theft, or chained attack.

For example, if a user clicks `https://your-org.salesforce.com/apex/MyPage?redirect=https://untrustedsiteexample.com`, the user is silently redirected to an untrusted site.

-   **[Protect Your App from Open Redirect Vulnerabilities](https://developer.salesforce.com/docs/platform/secure-coding/guide/security-protect-from-open-redirect-vulnerabilities.md)**  


    Protect against open redirect vulnerabilities by following the security guidelines consistently across Visualforce, Aura, and Lightning Web Components.


