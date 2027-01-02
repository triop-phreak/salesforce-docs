---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d01168b749b17bd6205b54f223b1e66df2d1b274902463793ad49d7351faedba
title: Approved Members Not Created or Emailed
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-community-manager/troubleshooting-approved-members-not-created-or-emailed.md
canonical_url: https://docs.mulesoft.com/api-community-manager/troubleshooting-approved-members-not-created-or-emailed
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c1383ccc66c05c33bdf2fd55ec7bb7371f1a75d96aa7d700c5d9314515f00352
description: MuleSoft Documentation Site
products:
  - API Community Manager
latest: true
---
---
product: API Community Manager
---

# Approved Members Not Created or Emailed

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

If your Winter '20 Salesforce organization has the member approval workflow active, and approving a
member and refreshing the screen removes the member from the list without creating the new user or
sending the new user email, either set the approver’s language to `English` or add the approver’s
language.

To set the approver’s language to English, configure the approver user in the `SelfRegister`
component and set the locale to `English`.

To add the approver’s language:

1.  Open Salesforce setup.

2.  Open company settings.

3.  Open language settings.

4.  Enable the appropriate languages and locales by enabling end-user languages, enabling
    platform-only languages, or enabling both.

5.  Add the language matching the approver user profile to the list of displayed languages.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
