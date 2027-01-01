---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 573b924fa53feb77c6f1542acf453127467d909f5a0d896480793eb0968909ea
title: Send - Append Attributes to the Audience for Easier Email Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ab_sending_appending_attributes_to_the_audience_for_easier_email_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ab_sending_appending_attributes_to_the_audience_for_easier_email_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7cec28661aff25ae671152816c5f83a1c6d7fdf7514588182d658aa69be2fd6
description: Northern Trail Outfitters wants to use Audience Builder to personalize a message by adding the subscriber's age without writing complex AMPscript or executing a query activity to join data relational data in the system.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Send - Append Attributes to the Audience for Easier Email Creation

Northern Trail Outfitters wants to use Audience Builder to personalize a message by adding the subscriber's age without writing complex AMPscript or executing a query activity to join data relational data in the system.

1. Select an audience.
2. To modify a segment, click the Segment tab.
3. To set the age range, open the Camping segment and drag in **Age Range = Equals**.
    
    ![Camping Segment Screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/ab_attribute_library.jpg)
4. To set an age range of 20 to 50 years, select Range from the dropdown menu, enter the appropriate values, and label your criteria.
    
    ![Edit Criteria Screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/ab_edit_criteria.jpg)
5. Click **Done**.
6. Click **Refresh**.
7. Click the Publish tab.
8. Deselect the Cyclists and Remainder check boxes.
9. Navigate to Append Attributes.
10. Click ![Edit Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/cab_editattribute.png) next to Demographics.
    
    ![Audience Type Screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/ab_audience_type.jpg)
    
    Admins can view the Edit Attribute Set dialogue. ![Edit Attribute Set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/ab_attribute_set.jpg) Audience Builder already created the Demographics set by selecting ABCUSTOMER and choosing Gender and AGE\_Range. Add a value for the Attribute Set Name label as necessary.
11. To close the dialog box, click **X** or **Save**.
12. With the **Demographics Attribute Set** checked, click **Refresh and Publish**.
13. Navigate to the published audience in the Subscribers tab. Find that audience in the specified folder in Audiences under Data Extension. The Campers contacts now include columns and data for AGE\_RANGE and Gender. Use these column names in the audience.
14. To edit the content of email for this audience, include these column names into your personalization strings using %%AGE\_RANGE%% or %%GENDER%%.

![Final Preview Screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/ab_final_preview.jpg)