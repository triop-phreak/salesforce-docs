---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6eebf8b1a7ba00ffce7e1ff5f03c5b5f50f21370a41db89cd0499dbefdf2f49
title: When to Harmonize
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_when_to_harmonize.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_when_to_harmonize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8af6c122b1f520f09e7d10ad76f85fd716d54726f03bd5d8e40731149752457
description: It's your choice to harmonize or not to harmonize, and when to do it. We have different recommendations based on whether you're a new or existing customer.
products:
  - Insurance
release: "264"
---
# When to Harmonize

It's your choice to harmonize or not to harmonize, and when to do it. We have different recommendations based on whether you're a new or existing customer.

- New customer
    
    Use the Salesforce data model from the start. You don't have any existing data to harmonize.
- Insurance implementation in progress (but not on production yet)
    
    Consider harmonizing your data and using the Salesforce data model even if it means pivoting your implementation. This way you can benefit from new features as they become available in future releases.
- Vlocity Insurance in production
    
    Not planning to change anything touching this model anytime soon? Hold off harmonizing for now.
    
    To benefit from new features in future releases, start planning your transition to the Salesforce data model.

Use the useVlocityPolicyModel custom setting to control whether your org uses the Salesforce data model. See [Enable or Disable the Insurance Industries Extension Data Model](https://help.salesforce.com/s/articleView?id=ind.insurance_enable_the_pre_existing_insurance_industries_extension_data_model_598317.htm&release=264.0.0&type=5 "When you install or upgrade to the Insurance managed package and the Insurance Industries Extension package, the Insurance Policy core object model is automatically enabled. But if you're upgrading and you're not prepared to use the Insurance Policy core object model yet, use a custom setting to disable the use of the core object model until you're ready to make the switch.").