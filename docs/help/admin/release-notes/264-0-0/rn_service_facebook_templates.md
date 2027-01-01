---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da8f4560cd9ceb3392d91dd5096056dfa3ac2c21dbb5320deb5681b6af5ff98a
title: Keep Facebook Notifications Working with Meta-Approved External Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_service_facebook_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_service_facebook_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba66da96e1e70b631bf48af17afda8dfb38fdccfbe176b9384b736fe3c2b6505
description: Meta requires automated outbound messages on enhanced Facebook channels to use approved utility templates. Update your notification messaging components to use the External Template format so your messages keep sending. Freeform text and media formats are no longer supported.
products:
  - Cross Cloud
release: "264"
---
# Keep Facebook Notifications Working with Meta-Approved External Templates

Meta requires automated outbound messages on enhanced Facebook channels to use approved utility templates. Update your notification messaging components to use the External Template format so your messages keep sending. Freeform text and media formats are no longer supported.

**Where:** This change applies to Enhanced Facebook.[View required editions](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&type=5&language=en_US)

**When:** External templates for Facebook are available in sandboxes on December 1, 2026 and in production orgs on December 15, 2026. Meta’s requirement takes effect January 2, 2027, so update your notification messaging components before then.

**How:** In the messaging component builder, open each notification messaging component that uses media or text formats and delete any media formats. Click **Add Format**, select **External Template**, and select your Facebook page. Since text formats can't be deleted, move External Template format to the top of the format priority list (above Text). Then choose a global template from the library, and for each template variable, such as a customer’s first name, set the Type field to **Literal**, **Constant**, or **Parameter**. Save and activate the component.

To confirm the update, send a test message and verify that it’s delivered through Facebook.

#### See Also

- [_Salesforce Help_: Update Facebook Messaging Components to Use External Templates](https://help.salesforce.com/s/articleView?id=service.messaging_facebook_templates.htm&language=en_US)
- [_Meta Documentation_: Send a Utility Message](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages/utility-messages)