---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70fc4a958c6ab0ed1fd404b8219def0f721070189f550841796fc074da916c89
title: Remove Business Units
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_remove_business_unit.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_remove_business_unit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 917c63aa397eb0e8612cd88d37c754f9844be6c7d48900aae7d696494de46c18
description: Want to clean up your business units? You can remove a business unit as long as none of its journeys are enabled as a Quick Send or in use by a campaign.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Remove Business Units

Want to clean up your business units? You can remove a business unit as long as none of its journeys are enabled as a Quick Send or in use by a campaign.

To remove a business unit:

1. In Salesforce, navigate to **Distributed Marketing Administration**.
2. Navigate to the **Business Unit** section.
3. Under **Business Units**, locate the business unit you want to delete.
4. Click the dropdown on the right side of the row, and choose **Delete**.
5. When prompted, click **Delete**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note If the business unit is successfully deleted, you get a success notification. Otherwise, you get a notification explaining why the business unit can't be deleted.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note You can create reports that show which campaigns or Quick Send messages are connected to business units. Create a report on the Campaign or Quick Send Message object, and define a filter where field Linked Business Unit isn't equal to NULL. Then add other fields like Message Name or Campaign Name to help provide context. To enable reporting on the Quick Send Message object, edit the object in Object Manager, and then enable Allow Reports.