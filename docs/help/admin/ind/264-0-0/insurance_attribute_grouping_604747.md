---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 588fb5296a5f75c7f05da99fc9e82ca7290de06dca7aa73ebb0c603e48c66473
title: Attribute Grouping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_attribute_grouping_604747.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_attribute_grouping_604747.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e33bcdcb19d749e058aa07da39b8e78688b7d099dba7dde8ab4a90b82dca9128
description: Group Types are used for attributes that become part of group insurance products.
products:
  - Insurance
release: "264"
---
# Attribute Grouping

Group Types are used for attributes that become part of group insurance products.

Groups are a way to classify attributes across categories. Attribute groups exist outside of the Attribute Category: Attribute hierarchy. For example, two Group Types for health, dental, vision, and voluntary benefit plans are In-Network and Out-of-Network.

![Corresponding diagram of information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/attributegroupdiagram_callouts.png)

When attributes include a group tag, the JSON gets this tag where these attributes are used. Vlocity uses attribute groups to create side-by-side comparisons of attributes and values that get displayed for users to see and compare.

When you model group plans, you can map these attribute groups to configured networks. To learn how, see [Configure Networks on a Root Plan Spec](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_networks_on_a_root_plan_spec.htm&release=264.0.0&type=5 "You can add existing provider networks to root plan (product) specs. Based on how you've configured the coverage specs on the root plan spec, you can map each provider network to specific coverage specs.").

If you haven't mapped the attribute groups to configured networks, the attribute group labels show up in the Large Group Quote UI.