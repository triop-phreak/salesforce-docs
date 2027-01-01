---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da15b2bfbf41036f54a18fdc3fd1fb23ea04cc0d2272b17d096c909282326e60
title: Enable Loyalty Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enable_loyalty_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enable_loyalty_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc20e938d9221b55d4cdfa064db60b90955f1d8f34dc88ad816bf3ceaa3853ef
description: Customers can define loyalty credits as a form of payment for products. Loyalty credits enable customers to use points or other customer loyalty awards to purchase products.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable Loyalty Pricing

Customers can define loyalty credits as a form of payment for products. Loyalty credits enable customers to use points or other customer loyalty awards to purchase products.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

If you enable loyalty pricing after installing or upgrading CME, you must run the Field Maps Maintenance job and re-create any custom field mappings.

1. Set the currency code and loyalty code for active price lists. You should have completed this step in the post-upgrade process. For more information, see [Set Currency and Loyalty Codes](https://help.salesforce.com/s/articleView?id=ind.comms_setting_currency_and_loyalty_codes.htm&type=5&language=en_US).
2. Run the EPCPEUpdateCurrencyCode class to copy the currency code into pricing elements. For more information, see [Run the EPCPEUpdateCurrencyCode Class](https://help.salesforce.com/s/articleView?id=ind.comms_t_running_the_epcpeupdatecurrencycode_class_137444.htm&type=5&language=en_US).
3. Enable loyalty pricing.
    1. On the Vlocity CMT Administration tab, click **Enable Features**.
    2. Next to Loyalty, click **Enabled**.
    3. Click the App Launcher and go to the **Vlocity CMT Administration** tab.
    4. Click **EPC Jobs**.
    5. Click Start beside the **Run the Create Default Pricing Variables and Bindings** job.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
        
        Note
        
        If you disable loyalty pricing after enabling it, some line items in some orders may become invalid. The best practice is to not disable loyalty pricing after it has been enabled.