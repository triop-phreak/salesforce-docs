---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73118a6bd9ac476b55f13aab02a645d73b7534fd7efc2f3f43b28753eeb52d31
title: Product References in EPC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_product_references_in_epc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_product_references_in_epc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f74c55a82d19630af09157ac2c92cc1b20bd9320a7669232762b0985a2216bc9
description: Use the Find References button in Vlocity Product Console to find references to a given product in active promotions, product bundles, assets, quote line items, order line items, and opportunity line items. This button assists you with determining the effect of changing product selling period and end of life dates.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Product References in EPC

Use the **Find References** button in **Vlocity Product Console** to find references to a given product in active promotions, product bundles, assets, quote line items, order line items, and opportunity line items. This button assists you with determining the effect of changing product selling period and end of life dates.

![Salesforce Industries Communications, Media, and Energy logo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cme_icon.png) This topic pertains to ​Salesforce Industries Communications, Media, and Energy Fall '18 and later.

To use the **Find References** button, go to the **General Properties** facet for the product, and the button is located next to the **Save** button. The **Partial List of Active References** dialog box displays.

The default number of rows returned for each reference object is 20, but this limit can be increased by setting the **FindReferencesRowCountLimit** custom setting in [CPQ Configuration Settings Reference](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_configuration_settings_reference_148927.htm&type=5&language=en_US). The maximum number of rows returned is 1000.

![Example of ​Partial List of Active References for the iPhone X product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/find_references.png)

To find order, quote, and opportunity line item references, each line item's fulfillment status (**vlocity\_cmt\_\_FulfilmentStatus\_\_c**) must be set to Draft, In Progress, PONR, or Pending. In order to find asset references, the asset's provisioning status (**vlocity\_cmt\_\_ProvisioningStatus\_\_c**) must be set to Active, Changed, or Deleted. These values are normally set by order management processes. If the statuses have null or other values, the references will not display.