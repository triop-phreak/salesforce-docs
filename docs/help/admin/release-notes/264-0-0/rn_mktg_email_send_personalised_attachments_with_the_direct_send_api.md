---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82a39c53f75ec57b9abfdf8f18a2b96c40082dfe8ab2b701edf487437c425b07
title: Send Multiple Personalized Attachments with the Direct Send API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mktg_email_send_personalised_attachments_with_the_direct_send_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_email_send_personalised_attachments_with_the_direct_send_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51bdeda2d2d1015dae95ff710528b27ffe1c58f9d673f08f7b52aea25aec3581
description: Send related documents together in one email instead of splitting them across several. Attach up to three documents to a single email in file types beyond PDF, such as images, Word, Excel, PowerPoint, CSV, and calendar files, up to 10 MB in total. Send personalized attachments by choosing a different file for each recipient. The Direct Send API checks file type, size, and attachment count before sending the email.
products:
  - Cross Cloud
release: "264"
---
# Send Multiple Personalized Attachments with the Direct Send API

Send related documents together in one email instead of splitting them across several. Attach up to three documents to a single email in file types beyond PDF, such as images, Word, Excel, PowerPoint, CSV, and calendar files, up to 10 MB in total. Send personalized attachments by choosing a different file for each recipient. The Direct Send API checks file type, size, and attachment count before sending the email.

**Where:** This change applies to Salesforce Enterprise and Unlimited editions with [access to Marketing Cloud Growth or Advanced edition](https://help.salesforce.com/s/articleView?language=en_US&id=mktg.mktg_editions.htm&type=5).

**How:** Encode each attachment in base64, or upload the file to Salesforce Files or your CMS. Then call the Direct Send API and pass the base64-encoded file, or the file name or location if you uploaded it to Salesforce, in the request parameters.