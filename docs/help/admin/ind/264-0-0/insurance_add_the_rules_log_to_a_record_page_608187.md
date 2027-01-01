---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8447d1d6661e6e03e559c0f7a3d01a4af6db0f1b6b9e7e61acf16faa1d989283
title: Add the Rules Log to a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_the_rules_log_to_a_record_page_608187.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_the_rules_log_to_a_record_page_608187.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39d1fccdd667449b0d5c4918743b71f02e99e50a67d3f278900c9f0c0edf310a
description: Salesforce admins can add the Rules Log Lightning web component to quotes, assets (policies), insurance policies, and claims.
products:
  - Insurance
release: "264"
---
# Add the Rules Log to a Record Page

Salesforce admins can add the Rules Log Lightning web component to quotes, assets (policies), insurance policies, and claims.

1. From the management settings for an object, go to **Lightning Record Pages**.
2. On the left pane, find the standard **Accordion** component and drag it onto the record page.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)
    
    Tip We designed these pages with the Accordion component on the right side of the Lightning Record Pages. You can also use the Tab component if you want to.
3. Back on the left pane, find the **Vlocity Rules Log** custom component.
4. Drag the **Vlocity Rules Log** component onto the **Accordion**.
5. (Optional) Rename the component Rules Log or another name of your choice.
6. For the Quote page, click the **Quote LWC** tab, then click inside the tab to select the Vlocity Insurance Quote component.
7. In the properties pane, select the Enable Debug Mode configuration option.
8. Click **Save**.