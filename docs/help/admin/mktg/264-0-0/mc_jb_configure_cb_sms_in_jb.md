---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be6297efb4746511fa92b5ebe6f6631949ac430609aabe190780db3720840a7e
title: Configure an Existing Content Builder SMS/MMS in Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_configure_cb_sms_in_jb.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_cb_sms_in_jb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c9edce7806276b9aa48fb1dbf07854f6d38be3b6b138a1d3be90aef428ed84f
description: Use the SMS/MMS activity to power Journey Builder SMS sends to Marketing Cloud Engagement contacts in a journey. You can add SMS or MMS messages that you created in Content Builder to a Journey Builder SMS/MMS activity. MMS is only available in the United States and Canada.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure an Existing Content Builder SMS/MMS in Journey Builder

Use the SMS/MMS activity to power Journey Builder SMS sends to Marketing Cloud Engagement contacts in a journey. You can add SMS or MMS messages that you created in Content Builder to a Journey Builder SMS/MMS activity. MMS is only available in the United States and Canada.

To send an SMS from a journey, the normalized phone number (country code + phone number with no dashes or parentheses) is required in your data extension. The Locale field isn’t required to send an SMS from Journey Builder.

1. In Journey Builder, drag the **SMS/MMS** activity to the canvas.
2. Click the **SMS/MMS** activity, and add a name and description.
3. To access an existing message, click **Select Message**, and select the type of message: Content Builder or SMS/MMS messages.
4. Select the message to send and click **Edit Selected Message**.
5. Configure the SMS/MMS activity.
6. Click **Save Message and Return**.
7. For a subscriber-level preview for your message, click **Subscriber Preview**.
8. Click **Done**.

Referencing other Content Builder content in blocks returns table and HTML wrappers instead of text. To reference this content, use code snippets. See [ContentBlockbyID](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-block-by-id.html).

#### See Also

- [Knowledge Article: MMS Guidelines](https://help.salesforce.com/s/articleView?id=004259607&type=1&language=en_US)