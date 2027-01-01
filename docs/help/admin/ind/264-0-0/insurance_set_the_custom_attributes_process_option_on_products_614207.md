---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bff2b9ba1ec2e767e52b7e5ea3b6ee7d87ad7fd6a9cc2fdf731adb9e9f7a1121
title: Set the Custom Attributes Process Option on Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_the_custom_attributes_process_option_on_products_614207.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_the_custom_attributes_process_option_on_products_614207.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b63b462ab98adac504fafa18487bb605fe78a7cc7f4e2aec49f7da0b34e412c3
description: Expose the Custom Attributes Process on the Products page (if it's not already available on the page). This option tells the Quote UI that it should use the OmniScript rather than the out-of-the-box form to add and modify insured items to a quote.
products:
  - Insurance
release: "264"
---
# Set the Custom Attributes Process Option on Products

Expose the Custom Attributes Process on the Products page (if it's not already available on the page). This option tells the Quote UI that it should use the OmniScript rather than the out-of-the-box form to add and modify insured items to a quote.

1. From **Setup**, click the **Object Manager** tab.
2. Select **Product**.
3. Click **Page Layouts**.
4. Click the name of the Product page layout you're using.
5. On the list of **Fields**, find **Custom Attributes Process** and drag it down onto the **Product Detail** area.
6. Click **Save**.
    
    After **Custom Attributes Process** is exposed on the Products page, you can select it in root product specs to have those products use your OmniScript in the Quote UI.