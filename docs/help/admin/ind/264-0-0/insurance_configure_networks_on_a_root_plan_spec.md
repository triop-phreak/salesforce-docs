---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c4f36fe03897ef76158038b4d1ab61680327d73898adff1003cb344851f1a6c
title: Configure Networks on a Root Plan Spec
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_networks_on_a_root_plan_spec.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_networks_on_a_root_plan_spec.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35b7654e3218217354a456e5c94ba757d999c46edb7b28713a7ecb8bb5a396f6
description: You can add existing provider networks to root plan (product) specs. Based on how you've configured the coverage specs on the root plan spec, you can map each provider network to specific coverage specs.
products:
  - Insurance
release: "264"
---
# Configure Networks on a Root Plan Spec

You can add existing provider networks to root plan (product) specs. Based on how you've configured the coverage specs on the root plan spec, you can map each provider network to specific coverage specs.

Before You Begin

- Configure all the provider networks you want to use.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    Make sure that all provider networks you want to use are set to Active.
- Make sure that the coverage specs contain attributes with the Attribute Group Type set correctly.

Later, when an insurance agent or customer service rep is quoting a plan, they can see the networks that are attached to the root plan spec. The agent working on the quote can configure attributes specific to each network on each coverage in a plan.

By the time you get to mapping provider networks to plan specs, you've already completed most of this workflow:

![Diagram that illustrates the workflow for creating attributes, adding them to coverage specs, adding the specs to root plans, mapping networks to the specs, and configuring provider networks](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/configure_network_root_plan_spec.png)

The most common examples of Attribute Group Types are In-Network and Out of Network, often used for health plans. When you map provider networks onto root plan specs, Attribute Group Types = Tiers. For example, you can associate a configured provider network to the In-Network tier.

1. On the root plan (product) you want to configure networks on, go to the **Network** tab.
2. Click **Add Network**.
3. Select a **Network**.
4. Under **Product**, choose the coverage spec you want to attach this network to.
5. Under **Jurisdiction**, choose the jurisdiction (location) that this network will be effective in.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    This field is mandatory because large group quotes use Jurisdiction to find applicable provider networks.
6. Under **Tier**, select the tier that this network applies to.
    
    Tier = the Attribute Group Type you choose when you configure an attribute on the Attribute Designer.
7. Enter a **Start Date** when this network configuration goes into effect.
8. (Optional) Enter an **End Date** for when you want this network configuration to stop working.