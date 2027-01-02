---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab2862615ac7dd5ae460a67c04185a77cc17d7f07ccbd6a62804818ba3381ac2
title: Common Reasons for Returned Submissions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-common-reasons-for-returned-submissions.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-common-reasons-for-returned-submissions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05055878f16162cdf309de5adb5012cb80ad038ba073f63427fd2260a5722ff4
products:
  - AppExchange
---

# Common Reasons for Returned Submissions

Security Review commonly returns Flow connector submissions for these reasons.

-   Hardcoded credentials in DataWeave.
-   Calls to log() that include payload or composite values.
-   Operations that return raw upstream payloads without explicit field filtering.
-   Error paths that propagate raw upstream error bodies to Flow.
-   Use of MD5, SHA1, or default hashWith for security-sensitive operations.
-   Missing input validation on Flow Builder inputs.
-   DataWeave that calls eval, run, evalUrl, or runUrl with user-controlled parameters.
-   Calls to readUrl without scheme or host allowlisting.

Submit a Salesforce Code Analyzer report with the Custom rules applicable to Flow connectors as part of your Security Review materials.

