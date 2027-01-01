---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b35537f5a5b41e44f5420ac7ee3da8e753c4f30528990705e9a4fd3a09252187
title: Large Group Quote Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_large_group_quote_lightning_web_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_large_group_quote_lightning_web_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36deef0442f80ccce67ab02490f158498a3c01ea5d291e557812e4a34a1607c6
description: The Large Group Quote LWC is specially designed to help you build complex quotes. It features a side panel for editing line items. Buttons for common actions display prominently so your users can issue policies, create quote versions, compare quote version histories, and add additional plans with ease.
products:
  - Insurance
release: "264"
---
# Large Group Quote Lightning Web Component

The Large Group Quote LWC is specially designed to help you build complex quotes. It features a side panel for editing line items. Buttons for common actions display prominently so your users can issue policies, create quote versions, compare quote version histories, and add additional plans with ease.

![The Large Group Quote LWC.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/j-l/large_group_quote_lwc.png)

This component supports multi-root quotes. A multi-root quote is a quote that has multiple root products. Users can view root products or plans and associated coverages on the same page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note The Large Group Quote LWC is designed to support synchronous and asynchronous rating for large group quoting. For small and medium group quoting, use the insQuote LWC. Read [insQuote Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.insurance_insquote_lwc.htm&release=264.0.0&type=5 "Use this component to display a quote. Calling other Lighting web components, insQuote, called Vlocity Insurance Quote in the Lightning App Builder, displays root products, coverages, insured items, insured parties, and attributes.") to learn how.

## Large Group Quoting Workflow

Your basic workflow:

- [Create a New Large Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_new_large_group_quote.htm&release=264.0.0&type=5 "To estimate how much a large group policy would cost, you use a quote.")
- [Configure a Large Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_a_large_group_quote.htm&release=264.0.0&type=5 "After you create a quote, configure it to provide the coverages needed.")

After you've created and configured a quote, there are a few other things to do and be aware of:

- [Large Group Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_large_group_rating.htm&release=264.0.0&type=5 "Rating for large groups is based on the rating procedure defined on the plans included in the quote. Rating procedures are created in the Business Rules Engine as Expression Sets.")
- [Optional Coverage Rules for Quoting](https://help.salesforce.com/s/articleView?id=ind.insurance_optional_coverage_rules_for_quoting_613045.htm&release=264.0.0&type=5 "When you make changes to insured items, insured parties, and coverages on the Quote UI, optional coverage rules run. Which rules run and what the system does depends on what you've done to the quote.")

- **[Large Group Quote LWC Experience Site User Permissions](https://help.salesforce.com/s/articleView?id=ind.insurance_large_group_quote_lwc_experience_site_user_permissions.htm&release=264.0.0&type=5)**  
    To help your users create large group quotes quickly, add the Large Group Quote LWC to Experience Sites.
- **[Create a New Large Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_new_large_group_quote.htm&release=264.0.0&type=5)**  
    To estimate how much a large group policy would cost, you use a quote.
- **[Configure a Large Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_a_large_group_quote.htm&release=264.0.0&type=5)**  
    After you create a quote, configure it to provide the coverages needed.