---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b7986016feeb53a392cd521a70b45a1448e843bc1f20c2c8094e1dcfb05236a
title: Usage with Einstein Conversation Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_eci_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_eci_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88bf71cf97ddd13d3b8198dae19085ae36cea62d3321e9828d16cc86ce3a88c8
description: Momentum is an independent video call capture tool, and is incompatible with Einstein Conversation Insights (ECI).
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Usage with Einstein Conversation Insights

Momentum is an independent video call capture tool, and is incompatible with Einstein Conversation Insights (ECI).

To use Momentum, first disable any video recording providers integrated with ECI, then turn off the Connect Einstein Conversation Insights to Data 360 setting, and finally turn off ECI. If the Connect Einstein Conversation Insights to Data 360 setting is on, you can't turn on Momentum.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important To use Momentum, you must turn off Einstein Conversation Insights. After Momentum's enabled, it isn't possible to turn on ECI again later.

The full use of Momentum is limited to users assigned a Momentum permission set.

Momentum doesn't include every ECI feature yet, so compare them before you switch. Some features not included with Momentum include:

- Voice call support
- Manual call upload
- In-person meeting transcription
- Conversation Insights and Hub tabs
- Sales Signals
- Conversation Search
- The Call Summary related list
- Call Highlights emails
- Call transcripts from Gong
- Sales Engagement actions triggered by call insights
- Any ECI insights on Service Cloud Voice calls

Video calls that ECI processed will have limited functionality until this data is moved to Momentum. This includes not being able to play video recordings or access call metrics, transcripts, call summaries, or insights processed by ECI.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If your org's ECI data hasn’t been [migrated to the Salesforce Platform](https://help.salesforce.com/s/articleView?id=005317124&type=1&language=en_US), you're not eligible to use Momentum even if you've turned off ECI.

## Turn Off Einstein Conversation Insights

After you disable video recording providers, turn off the Connect Einstein Conversation Insights to Data 360 setting, and turn off Einstein Conversation Insights (ECI), you can turn on and set up Momentum. You can’t undo this action or use ECI after you turn on Momentum.

1. Turn off any video recording providers you’ve connected. From Setup, use Quick Find to search for and select **Zoom Video Setup**, **Microsoft Teams Video Setup**, or **Google Meet Video Setup**.
2. Turn off the integration on each page.
3. From Setup, use Quick Find to search for **Einstein Conversation Insights**.
4. Select **General Settings**.
5. If you have Data 360 enabled, turn off the **Connect Einstein Conversation Insights to Data 360** setting.
    
    This step is required. When you turn off this setting, Salesforce unschedules the Einstein Conversation Insights data transforms in Data 360.
6. Turn off **Einstein Conversation Insights**.

If you can’t turn off ECI or the Data 360 connection, [contact Salesforce Customer Support](https://help.salesforce.com/s/articleView?id=005167035&type=1&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If you turned on Momentum without first turning off the Connect Einstein Conversation Insights to Data 360 setting, Salesforce automatically disables the Einstein Conversation Insights data transforms in Data 360.