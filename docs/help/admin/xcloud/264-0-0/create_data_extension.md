---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14d0af03c5acde064d0d69e3bdee05a16348d56464cee6558ada851a7dee56d5
title: Send Loyalty Promotion Segments to Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_data_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_data_extension.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9abcc85e5369e1720bc03c1abee34bbcea873a482029dd33ef55c0e0986049e
description: Use Marketing Cloud Connect or custom import or export jobs to send Loyalty Promotion Segment and Loyalty Promotion data to Marketing Cloud Engagement and send campaigns to the members.
products:
  - Loyalty Management
release: "264"
---
# Send Loyalty Promotion Segments to Marketing Cloud Engagement

Use Marketing Cloud Connect or custom import or export jobs to send Loyalty Promotion Segment and Loyalty Promotion data to Marketing Cloud Engagement and send campaigns to the members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

To send Loyalty Promotion Segments to Marketing Cloud Engagement, use Marketing Cloud Connect. For details, refer to [Marketing Cloud Connect Help](https://help.salesforce.com/articleView?id=mc_co_marketing_cloud_connect.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note Marketing Cloud Connect API user must be assigned the Loyalty Management permission set in the Salesforce org. This ensures that the Loyalty Management objects are available to be added as data sources for data extensions in the Engagement org.

To send campaigns to the members, do the following:

- Create content for your emails with the name of the promotion and loyalty program member email addresses using Email Studio content creation tools. For details on how to create email content, refer to [Email Studio > Content](https://help.salesforce.com/articleView?id=mc_es_content.htm&type=5&language=en_US).
- Use [Journey Builder](https://help.salesforce.com/articleView?id=mc_jb_journey_builder.htm&type=5&language=en_US) to orchestrate and automate marketing campaigns and message sequences.

If the member’s profile matches with the promotion data segment, an email is sent to the member. Based on the member’s interaction, the push notifications are sent, which enables the member to make a purchase. The activity gets recorded in the transactional journal.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note If the Marketing Cloud Connect doesn’t list the loyalty entities, ensure to export data from Loyalty and import data into Engagement through custom jobs.

#### See Also

- [_Trailhead_: Loyalty Marketing Campaigns](https://trailhead.salesforce.com/en/content/learn/modules/loyalty-marketing-campaigns)