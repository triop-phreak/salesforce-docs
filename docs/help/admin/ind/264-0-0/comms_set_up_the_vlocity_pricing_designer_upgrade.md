---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93862abd4f46600b040fffbafc49ffda216a22d61f6eb036b1eadd9bcce45e02
title: Set Up the Vlocity Pricing Designer (Upgrade)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_the_vlocity_pricing_designer_upgrade.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_the_vlocity_pricing_designer_upgrade.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3a21384031aaf1a57c0efcd54c0377cf3677b11204c2ace133bf790744232b8
description: Perform the following steps to ensure the Pricing Designer displays the correct page layouts and compact layouts.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set Up the Vlocity Pricing Designer (Upgrade)

Perform the following steps to ensure the Pricing Designer displays the correct page layouts and compact layouts.

1. If you're upgrading from Winter '21 or earlier releases, set up the Pricing Designer Lightning App:
    
    - From Setup, enter App Manager in the **Quick Find** box.
    - Click App Manager. The Lightning Experience App Manager page appears.
    - Scroll down and click Vlocity Pricing Designer. If you do not see **Vlocity Pricing Designer**, but instead see **Vlocity Pricing Console**, then continue with the following steps.
    - Click the arrow on the right, then click Edit. The App Details and Branding page appears.
    - If the name is **Vlocity Pricing Console**:
        
        - In the **App Name** field, update the Label to Vlocity Pricing Designer.
        - In the **Description** field, type Manage Pricing Configuration.
        - Click Save.
    - From the left panel, click User Profiles.
    - Ensure that your Administrator profile (e.g., System Administrator) is active under the **Selected Profiles** list.
        
        ![Admin Profile page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vpd_adminprofile.png)
2. Rename the **Promotion** tab:
    
    - Click Setup.
    - In the **Quick Find** box, type R
    - Click Rename Tabs and Labels.
    - In the **Custom Tabs** section, beside **Promotions**, click Edit.
    - Change the value of **Plural** to Promotions/Discounts.
    - Click Save.