---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f7dd7086e99fd6287f9bb19cb316ae8f0c594767403e5cbe2309b07991c8e9a
title: Document Your Responses to False Positives
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/security-review-document-responses.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-document-responses.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aedcd0565868555c13cc5e4d0bbf9007c6d7c6acece0c6c21bb00c4a4df1a9db
products:
  - AppExchange
---

# Document Your Responses to False Positives

Most often, false positives appear in Source Code Scanner (Checkmarx), ZAP, or Burp Suite scanner results. False positives occasionally show up in Salesforce security review failure reports. In either case, you can improve your likelihood of passing security review by including a false-positive explanatory document when you submit your code.

Use our [False Positive Documentation template](https://docs.google.com/document/d/1_BcwGdfvkLCrDc2PZfb5VBwe7ooYOEzQ/edit) to provide your responses. For each flagged issue, include:

-   Location–State the code location of the reported vulnerability.
-   Explanation–Explain why the flagged code doesn’t pose a vulnerability.

In addition to providing rationales for false positives, include in your documentation explanations that clarify special use cases, circumstances, or exceptions.

Some categories of security scan results are false positives that don’t require documentation or code reworking. These categories exist in most of the security scanners that we accept for security review. Other scan results fall into severity categories that require attention because they highlight known security vulnerabilities. If you can’t submit justifiable false positive documentation, rework the flagged code to meet security standards.

|Scanner|Scan Results Requiring Attention for Security Review|Scan Results Not Requiring Attention|
|-------|----------------------------------------------------|------------------------------------|
|Source Code Scanner (Checkmarx)|All issues regardless of severity level that aren’t labeled “Code Quality”|Issues labeled “Code Quality”|
|ZAP, Burp Suite or any other DAST scanner|Issues categorized as critical and high-severity|Action on low and medium severity issues isn’t required, but investigation into whether they pose a security threat is encouraged|

