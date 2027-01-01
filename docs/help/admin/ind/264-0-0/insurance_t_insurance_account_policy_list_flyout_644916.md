---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 568c0e2d4e8896320fe41591094fc6c1149cc7141d60e8994df57a2fed60f216
title: Insurance Account Policy List Flyout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_insurance_account_policy_list_flyout_644916.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_account_policy_list_flyout_644916.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2c2510f0484071f89b69f8a41c2d4e0f9a04e49dfe89d6ef8abdcb37f12689c
description: Users can click a link on the Insurance Account Insurance Policy List Component or the Insurance Account (Asset) Policy List Component component to see the contents of this component, which shows additional information about the price of the policy.
products:
  - Insurance
release: "264"
---
# Insurance Account Policy List Flyout

Users can click a link on the Insurance Account Insurance Policy List Component or the Insurance Account (Asset) Policy List Component component to see the contents of this component, which shows additional information about the price of the policy.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: **insAccountPolicyListFlyout**
- LWC: **cfInsAccountPolicyListFlyout**
- Label: **Insurance Account Policy List Flyout**

This component is designed for both desktop and mobile.

This component uses the Lightning design system. Newport isn't supported.

Here's what the Account Policy List Flyout component looks like when it's rendered in the Broker site:

![Illustrates how the components render in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/agentportal_accountpolicylistflyout.png)

The parts of this component are:

1. **Premium**
    
    Total premium for this policy
2. **Taxes**
    
    Total taxes on this policy
3. **Fees**
    
    Total fees for this policy

## What Your Users Can Do on this Component

Users can view additional information about the breakdown of the premium price for this policy.

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/agentportal_accountpolicylistflyout_fc.png)

This FlexCard contains several elements, including:

- Text elements that display labels we typed in directly
- Field elements that have **Output** set to pull and display data from the parent card's data source

## Data Source

This component doesn't have its own data source. Instead, because it's a child card, it pulls values from its parent card's data source.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview