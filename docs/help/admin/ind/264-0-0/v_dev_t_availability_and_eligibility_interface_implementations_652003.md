---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ada249de88f5ff169769bc6c64f2734018b9f44215af2b490774bc162c59588
title: Availability and Eligibility Interface Implementations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_availability_and_eligibility_interface_implementations_652003.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_availability_and_eligibility_interface_implementations_652003.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 934448838a2bdd1d4447228b2f0e8bf027886538f7db337d378844afb4a65da9
description: Use the Availability and Eligibility interfaces to interrupt a flow to return specific items. For example, when you create a quote, you want Vlocity to return the available and eligible offers.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Availability and Eligibility Interface Implementations

Use the Availability and Eligibility interfaces to interrupt a flow to return specific items. For example, when you create a quote, you want Vlocity to return the available and eligible offers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note This Availability and Eligibility Interface Implementation is extended from ‌Classic mode to Standard Cart API. For more details, see [Availability and Eligibility Interface Implementation](https://developer.salesforce.com/docs/industries/cme/guide/std_comms-get-list-of-products.html#availability-and-eligibility-interface).

Availability is based on the customer's geographic location, such as their postal code. Some products and services are available in the geographic location, and some are not. Product Availability checks the customer’s address and returns the available products. Unavailable products are excluded from selection in Opportunities, Orders, and Quotes, and appear in the Product Not Available related list.

Eligibility is based on customer information that the system tracks, such as whether or not the customer pays his bills, the volume of her business, or the type of account, such as business or consumer. A customer may be eligible for a promotion based on current assets that have not yet been activated but have been purchased today. Product eligibility checks the customer’s account and returns eligible products.

Availability and eligibility rules run before Vlocity Cart displays products and promotions that customers can select. Ineligible products are excluded from Vlocity Cart and appear in the Products Not Eligible related list.

By default, the availability interface runs first and is followed by the eligibility interface. You can reverse this sequence.

Product eligibility behaves differently in open (loosely typed) and strong (strongly typed) interface implementations.

In the default open interface implementation, product eligibility returns both qualified and unqualified objects. The return type is ProductWrapper. If the includeineligible setting is selected, the implementation returns all qualified and unqualified objects. The reasons for qualification or disqualification are also returned if the rules specify to do so.

In a strongly typed interface implementation, product eligibility returns only the qualified items. When the includeineligible setting is not selected, the implementation returns only qualified items.

- **[Setting includeineligible](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_setting_includeineligible_652018.htm&release=264.0.0&type=5)**  
    The includeineligible custom setting controls the eligibility implementation and indicates whether to return all items or only qualified items. The includeineligible custom setting is automatically installed with the ​Salesforce Industries Communications, Media, and Energy package. The default setting is false. If the org does not include includeineligible, the behavior is as if the setting were false.