---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0805d82e63da2b7c962d0abc2d4f9a2cb5adced9a652dd8096e249ddc19d75de
title: EmailMessages Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/emailmessages/apex-system-emailmessages-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-emailmessages-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9280b7bf2d0461c36e44fccddc4434ef06545cc1f5b6870b713c38d723e59089
products:
  - Salesforce Platform
---

# EmailMessages Methods

The following are static methods for `EmailMessages`.

-   **[getFormattedThreadingToken(recordId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/emailmessages/apex-system-emailmessages-getformattedthreadingtoken.md)**  


    Returns an email threading token that’s formatted with the correct prefix and suffix. This token can be embedded in an outbound email body, email subject, or both the body and subject. When users reply to the email, threading tokens can be used to attach responses to a record, such as a Case record in Email-to-Case.

-   **[getRecordIdFromEmail(subject, textBody, htmlBody)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/emailmessages/apex-system-emailmessages-getrecordidfromemail.md)**  


    Returns the record ID corresponding to the specified email threading token, or returns null if none is found.


