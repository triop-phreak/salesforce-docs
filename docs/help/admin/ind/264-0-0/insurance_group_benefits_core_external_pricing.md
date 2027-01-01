---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c41afd7540f7b35f941a16e62be864067c9df21ea0cbe2c88ba931ba1b7816fa
title: External Pricing for Group Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_external_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_external_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79a9956a2397b07370afb1671d8bab7100297f6a063460b673dddec0af6a878c
description: Use an external pricing service to calculate premium amounts for group benefit products, with configurable aggregation across the group hierarchy and proration behavior throughout the policy lifecycle.
products:
  - Insurance
release: "264"
---
# External Pricing for Group Benefits

Use an external pricing service to calculate premium amounts for group benefit products, with configurable aggregation across the group hierarchy and proration behavior throughout the policy lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

External pricing is a configuration that sends the group hierarchy to an external rating engine and maps the returned premiums to the quote and policy records.

External pricing integrates with the taxes and fees framework. When external pricing is active, the system sends the group hierarchy (member demographics, root product, group class, coverage levels, and associated attributes) to an external rating engine and maps the returned premiums at the per-member, per-coverage level.

## Supported Configurations

| Premium source | Surcharge source | Supported |
| --- | --- | --- |
| Internal | Internal | Yes |
| External | Internal | Yes |
| External | External | No |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note External surcharge calculation isn’t supported. Taxes and fees are always calculated internally using the configured ProductSurcharge records, regardless of the premium source.

## Lifecycle Coverage

External pricing is invoked at every lifecycle stage where premium calculation occurs.

| Stage | What happens |
| --- | --- |
| Quoting and pre-enrollment | Initial rating for new business. The external flow calculates premiums for the full census. |
| Endorsement | Re-rating for mid-term changes such as plan changes, new hires, or coverage adjustments. |
| Renewal | Re-rating against the new contract term rates. |
| Cancellation | The external engine calculates refund amounts for the terminated coverage period. |
| Reinstatement | Historical premiums are restored from the prior active state. |

- **[Set Up External Pricing for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_set_up_external_pricing.htm&release=264.0.0&type=5)**  
    Configure a group benefit product to retrieve premium amounts from an external pricing service.