---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a724d32e03cc89b1a1a035de1e85328606626c57e53d644bcec38591008f1374
title: Debug Attribute and Attribute Value Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_debug_attribute_and_attribute_value_rules_611236.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_debug_attribute_and_attribute_value_rules_611236.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dd3f712959df9f2a12aad6c6a3112d795fd9b350e3eb7a28099449e60c66215
description: Debug mode gives you insight into attributes and attribute rules for a quote.
products:
  - Insurance
release: "264"
---
# Debug Attribute and Attribute Value Rules

Debug mode gives you insight into attributes and attribute rules for a quote.

Before You Begin

You must enable Debug Mode on the Quote UI before you can use the Attribute and Attribute Value Rules Debug Log.

- **Enable Debug Mode** and **Show Actions** using the steps in [Enable Quote UI Configuration Options](https://help.salesforce.com/s/articleView?id=ind.insurance_enable_quote_ui_configuration_options_611168.htm&release=264.0.0&type=5 "You can choose several Quote UI configuration options based on your business needs.")
- Verify that the **Debug Mode** button is visible on the Quote LWC page.
    
    ![Quote LWC tab with Debug Mode highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/d/debug_mode_button_800.png)

1. Click **Debug Mode**.
    
    The button label changes to **Production Mode**.
2. In debug mode, you can open a root product, an insured item, or a coverage and see its attribute rules in a table.
3. Click **Production Mode** to turn debug mode off.