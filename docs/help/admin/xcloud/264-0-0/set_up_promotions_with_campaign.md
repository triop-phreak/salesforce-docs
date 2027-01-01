---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1394dec4a7cf53111f83aaf2808d9f35ed5764eb261090e5e710a3e7f9749039
title: Set Up Promotions With Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/set_up_promotions_with_campaign.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.set_up_promotions_with_campaign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d93e6ae475d53d13eca5d8a0138e5e7d5bb8cc10a97eb73e8c2d7d8c6b62c06f
description: You can set up and manage promotions with campaign members when you don’t have Data Cloud in your Salesforce org. Use campaigns to identify the right customer segments and send promotional campaigns to these customers. The segments and members are created using Salesforce Reports. Use data extensions with loyalty data and send promotional campaigns to efficiently create and track customer journeys through Journey Builder.
products:
  - Loyalty Management
release: "264"
---
# Set Up Promotions With Campaigns

You can set up and manage promotions with campaign members when you don’t have Data Cloud in your Salesforce org. Use campaigns to identify the right customer segments and send promotional campaigns to these customers. The segments and members are created using Salesforce Reports. Use data extensions with loyalty data and send promotional campaigns to efficiently create and track customer journeys through Journey Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

Follow these steps to set up a promotion with campaign members:

- Identify loyalty program members by creating a custom report using [Salesforce Reports](https://help.salesforce.com/articleView?id=reports_defining_report_types.htm&language=en_US).
- Add the identified loyalty program members to [Campaigns](https://help.salesforce.com/articleView?id=campaigns_reportwizard.htm&type=5&language=en_US). You can view all promotions associated with a campaign on the Campaign record page.
- Configure [Marketing Cloud Connect](https://help.salesforce.com/articleView?id=mc_co_marketing_cloud_connect.htm&language=en_US) to send the campaign members and loyalty promotions to the Marketing Cloud Engagement.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)
    
    Important The Marketing Cloud Engagement Connect API user must be assigned the Loyalty Management permission set in the Salesforce org. This ensures that the Loyalty Management objects are available to be added as data sources for data extensions in the Engagement org.
- Use [Data Extensions](https://help.salesforce.com/articleView?id=mc_jb_data_extension.htm&language=en_US) to synchronize with the loyalty data and to view the campaign members.
- [Create a Promotion](https://help.salesforce.com/articleView?id=create_a_promotion.htm&language=en_US).
- Map campaigns to promotions.
- Add [partner products](https://help.salesforce.com/articleView?id=add_partner_products.htm&language=en_US).
- Use [Journey Builder](https://help.salesforce.com/articleView?id=mc_jb_journey_builder.htm&type=5&language=en_US) to send promotional campaigns.

If the member’s profile matches with the promotion data segment, an email is sent to the member. Based on the member’s interaction, push notifications that encourage the member to make a purchase are sent. The activity is recorded in the transactional journal.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note If the Marketing Cloud Connect doesn’t list the loyalty entities, make sure to export data from Loyalty and import data into Engagement through custom jobs.

#### See Also

- [_Trailhead_: Loyalty Marketing Campaigns](https://trailhead.salesforce.com/en/content/learn/modules/loyalty-marketing-campaigns)