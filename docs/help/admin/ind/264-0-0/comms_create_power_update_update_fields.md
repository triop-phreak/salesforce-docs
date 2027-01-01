---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b02437557575283aae61c9c5f13afa22f321dc8a5c4c4738fdeb6a0eac9d8c7
title: Create Power Update Update Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_power_update_update_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_power_update_update_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 929bdb0340943a49f3000e5260c44a8c2a60d398eada5d52341a72c81286ab64
description: Update fields are the picklist options in the Power Update Edit panel. In the images below, each of the picklist values in the Edit panel corresponds to the fields in the Power Update Update Fields tab.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Power Update Update Fields

Update fields are the picklist options in the Power Update Edit panel. In the images below, each of the picklist values in the Edit panel corresponds to the fields in the Power Update Update Fields tab.

The Edit panel supports string and double SOAP type values.

**Power Update Edit Panel**

![The location of the Add a Field to Change menu command.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_powerupdate_editpanel.jpg)

**Vlocity CMT Administration Power Update**

![The Update Fields tab lists the names of the update fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadmin_powerupdate_updatefields.jpg)

- Quantity corresponds to the OpportunityLineItem, QuoteLineItem, and OrderItem Quantity fields.
- One Time Manual Discount corresponds to the OpportunityLineItem, OrderItem, and QuoteLineItem vlocity\_cmt\_\_OneTimeManualDiscount\_\_c fields.
- Recurring Manual Discount corresponds to the OpportunityLineItem, QuoteLineItem, and OrderItem vlocity\_cmt\_\_RecurringManualDiscount\_\_c fields.

To create edit fields:

1. On the Vlocity CMT Administration Power Update tab, click **Update Fields**.
2. At the bottom of the page, click **Add**.
    
    Two empty boxes and one picklist appear.
    
    ![Three fields with red borders and no labels appear. The last one is a picklist.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadmin_powerupdate_displayfields_empty.jpg)
3. In the first red box, enter the sequence in which the picklist item should appear.
4. From the picklist, select the object in which the field appears.
5. Click the **Action** icon ![Action icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadmin_actionicon.jpg).
    
    The **Field Selection** dialog box opens.
6. Select the field that contains the information to display.
    
    ![The Quote Line Item field is displayed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadmin_powerupdate_updatefields_add.jpg)
7. Click **Save**.