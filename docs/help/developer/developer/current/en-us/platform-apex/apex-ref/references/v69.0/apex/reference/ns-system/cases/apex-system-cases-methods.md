---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c01be94161f441d56bdf1f676b5272b0dfb06ee2aae180eb05321e7072765122
title: Cases Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/cases/apex-system-cases-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-cases-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1725525b91b1f9265d112789abaf43f4b946cedc61a5bd54f0beef7d50e41e82
products:
  - Salesforce Platform
---

# Cases Methods

The following are static methods for `Cases`.

-   **[generateThreadingMessageId(caseId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/cases/apex-system-cases-generatethreadingmessageid.md)**  


    Returns an RFC 2822-compliant message identifier that contains information used to match the email and its replies to a case.

-   **[getCaseIdFromEmailHeaders(headers)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/cases/apex-system-cases-getcaseidfromemailheaders.md)**  


    Returns the case ID corresponding to the specified email header information, or returns null if none is found.

-   **[getCaseIdFromEmailThreadId(emailThreadId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/cases/apex-system-cases-getcaseidfromemailthreadid.md)**  


    Returns the case ID corresponding to the specified email thread ID. **(Deprecated. Use getCaseIdFromEmailHeaders and EmailMessages.getRecordIdFromEmail instead.)**


