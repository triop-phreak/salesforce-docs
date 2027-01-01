---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9daa6c6918ddd6ba937ada355c3ab74f039dbe99903900c9b7e0bb90ed3a03e9
title: Target Marketing Triggers More Precisely with New Configuration Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mktg_triggers_new_configuration_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_triggers_new_configuration_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce2338d3a650302cb1e038297d73ed5735b5c543fc02c663392b89d89fb8682e
description: Help your marketers reach the shoppers most likely to convert. Refine who qualifies for a trigger by setting custom inactivity criteria, excluding shoppers who have already purchased, and filtering for high-intent shoppers based on product page visits. Match triggers to your own data with configurable engagement values and channel mapping.
products:
  - Cross Cloud
release: "264"
---
# Target Marketing Triggers More Precisely with New Configuration Options

Help your marketers reach the shoppers most likely to convert. Refine who qualifies for a trigger by setting custom inactivity criteria, excluding shoppers who have already purchased, and filtering for high-intent shoppers based on product page visits. Match triggers to your own data with configurable engagement values and channel mapping.

**Where:**

**Where:** This change applies to Salesforce Enterprise and Unlimited editions with:

- Marketing Cloud Next Growth and Advanced editions with the Salesforce Foundations add-on
- Marketing Cloud Account Engagement Growth, Plus, Advanced, or Premium editions with the Salesforce Foundations add-on
- Any Marketing Cloud Engagement+ edition with the Salesforce Foundations add-on

**Why:** Refine who qualifies for each trigger so your marketers reach the shoppers most likely to convert.

- For abandonment triggers, set the criteria that qualify a shopper as inactive, such as no purchase, no cart activity, no website activity, or no product page visit.
- Exclude shoppers who bought the visited product or any product during the lookback period, so you don't send back-in-stock, low-inventory, or price-drop messages to customers who have already converted.
- Filter for high-intent shoppers by setting a minimum number of product page visits.
- Configure engagement values to match your custom data instead of hard-coded defaults.
- Map Contact Point data model objects (DMOs) to determine which channels each trigger can use for outbound messages.

#### See Also

- [_Salesforce Help:_ Configure Custom Engagement Values for Marketing Triggers](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_custom_dmo_values.htm&type=5&language=en_US)