---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb4cd98b3d39db68a83734950021737fcfb0650c5af4ac7b0bbb12b05e304a95
title: Create Power Update Display Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_power_update_display_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_power_update_display_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10679d948923ae8e0f20775d97e6b69939de4f2c021f15cfa87005037c487e80
description: Display fields are the column names in the Power Update Records panel. In the images below, each of the column names in the Records panel corresponds to the fields in the Power Update Display Fields tab.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Power Update Display Fields

Display fields are the column names in the Power Update Records panel. In the images below, each of the column names in the Records panel corresponds to the fields in the Power Update Display Fields tab.

**Power Update Records Panel**

![Power Update Records Panel with column names highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_powerupdate_recordspanel_displayfields.jpg)

**Vlocity CMT Administration Power Update Display Fields Tab**

![The Display Fields tab lists the fields that correspond to the Power Update Records Panel column headers.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadmin_powerupdate_displayfields.jpg)

- Product Name corresponds to the OpportunityLineItem, QuoteLineItem, and OrderItem ProductName\_\_c fields.
- Provisioning Status corresponds to the OpportunityLineItem, QuoteLineItem, and OrderItem vlocity\_cmt\_\_ProvisioningStatus\_\_c fields.
- Quantity corresponds to the OpportunityLineItem, QuoteLineItem, and OrderItem Quantity fields.
- One Time Manual Discount corresponds to the OpportunityLineItem, QuoteLineItem, and OrderItem vlocity\_cmt\_\_OneTimeManualDiscount\_\_c fields.
- One Time Total corresponds to the OpportunityLineItem, QuoteLineItem, and OrderItem vlocity\_cmt\_\_OneTimeTotal\_\_c fields.
- Recurring Manual Discount corresponds to the OpportunityLineItem, QuoteLineItem, and OrderItem vlocity\_cmt\_\_RecurringManualDiscount\_\_c fields.
- Recurring Total corresponds to the OpportunityLineItem, QuoteLineItem, and OrderItem vlocity\_cmt\_\_RecurringTotal\_\_c fields.

To create display fields:

1. On the Vlocity CMT Administration Power Update tab, click **Display Fields**.
2. At the bottom of the page, click **Add**.
    
    Two empty boxes and one picklist appear.
    
    ![Three fields with red borders and no labels appear. The last one is a picklist.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadmin_powerupdate_displayfields_empty.jpg)
3. In the first red box, enter the sequence in which the column heading should appear.
4. From the picklist, select the object in which the field appears.
5. Click the **Action** icon ![Action icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadmin_actionicon.jpg).
    
    The **Field Selection** dialog box opens.
6. Select the field that contains the information to display.
    
    ![The field on the left is selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadmin_powerupdate_displayfields_add.jpg)
7. Click **Save**.