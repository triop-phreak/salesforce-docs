---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23add598c059682cc7b500fdae753740616f95f50af703912e39cc8cea9c02b9
title: Create Power Update Query Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_power_update_query_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_power_update_query_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3321de66532ac449cc0303eebf8829ae01e6e2d396476113af273e66b90cf6ad
description: Query fields are the picklist options in the Power Update Query panel. In the images below, each of the picklist values in the Query panel corresponds to the fields in the Power Update Query Fields tab.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Power Update Query Fields

Query fields are the picklist options in the Power Update Query panel. In the images below, each of the picklist values in the Query panel corresponds to the fields in the Power Update Query Fields tab.

The Query panel supports SOAP type string, Double, and Boolean values.

**Power Update Query Panel**

![The location of the Add a Field to Query menu command.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_powerupdate_querypanel.jpg)

**Vlocity CMT Administration Power Update Query Fields Tab**

![The Query Fields tab lists the names of the query fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadmin_powerupdate_queryfields.jpg)

- One Time Manual Discount corresponds to the OpportunityLineItem, OrderItem, and QuoteLineItem vlocity\_cmt\_\_OneTimeManualDiscount\_\_c fields.
- Recurring Manual Discount corresponds to the OpportunityLineItem, QuoteLineItem, and OrderItem vlocity\_cmt\_\_RecurringManualDiscount\_\_c fields.
- One Time Total corresponds to the OpportunityLineItem, QuoteLineItem, and OrderItem vlocity\_cmt\_\_OneTimeTotal\_\_c fields.
- Recurring Total corresponds to the OpportunityLineItem, QuoteLineItem, and OrderItem vlocity\_cmt\_\_RecurringTotal\_\_c fields.
- Product Name corresponds to the OpportunityLineItem, QuoteLineItem, and OrderItem ProductName\_\_c fields.
- Quantity corresponds to the OpportunityLineItem, QuoteLineItem, and OrderItem Quantity fields.
- Provisioning Status corresponds to the OpportunityLineItem, QuoteLineItem, and OrderItem vlocity\_cmt\_\_ProvisioningStatus\_\_c fields.

To create query fields:

1. On the Vlocity CMT Administration Power Update tab, click **Query Fields**.
2. At the bottom of the page, click **Add**.
    
    Two empty boxes and one picklist appear.
    
    ![Three fields with red borders and no labels appear. The last one is a picklist.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadmin_powerupdate_displayfields_empty.jpg)
3. In the first red box, enter the sequence in which the picklist item should appear.
4. From the picklist, select the object in which the field appears.
5. Click the **Action** icon ![Action icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadmin_actionicon.jpg).
    
    The **Field Selection** dialog box opens.
6. Select the field that contains the information to display.
    
    ![The Quote Line Item field is displayed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadmin_powerupdate_queryfields_add.jpg)
7. Click **Save**.