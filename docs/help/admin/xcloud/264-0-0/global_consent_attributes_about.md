---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c346b557cff4169033b417bedda3273266e9685127328c51849507c4bbf055b8
title: About Additional Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_consent_attributes_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_consent_attributes_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 665ce526756390ea242cfa75b83bf1d683a3b74833c624bd31d920268be46029
description: Additional attributes extend consent records with custom fields beyond the standard fields provided by Global Consent Manager. Configure additional attributes in Privacy Center to track business-specific data, such as product categories, division identifiers, or downstream delivery preferences.
products:
  - Security
  - Cross Cloud
release: "264"
---
# About Additional Attributes

Additional attributes extend consent records with custom fields beyond the standard fields provided by Global Consent Manager. Configure additional attributes in Privacy Center to track business-specific data, such as product categories, division identifiers, or downstream delivery preferences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

## Attribute Types

When you create an additional attribute, you select an **Attribute Type** that controls how Global Consent Manager stores and processes the attribute during consent events. After creating additional attributes, you can select them when building a Global Consent Definition.

**Additional Partition ID**

A non-standard identifier used to segment consent records separately from a standard identity. It acts as a secondary key that Global Consent Manager uses to manage consent for specific business units or accounts independently, even for the same individual.

**Additional Consent Parameters**

Attributes that define the scope, context, or categorization of a consent record. These parameters establish the rules of the consent and affect how Global Consent Manager categorizes and processes consent records.

**Additional Consent Options**

Supplementary metadata and preferences passed to downstream execution systems (such as Marketing Cloud). These options provide execution details without altering the fundamental identity or categorization of the consent record.

![Examples of Additional Attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_example.png)

Examples of Additional Attributes

- **Division Identifier** (Additional Partition ID): A financial services organization tracks consent separately for Division A and Division B so that an opt-out in one division doesn’t affect the other.
- **Product Line** (Additional Consent Parameters): An organization categorizes consent by product line (such as Wearables) to segment communications under the same consent purpose.
- **Email Format** (Additional Consent Options): A subscriber specifies a preference for HTML vs. plain-text emails, which is passed to Marketing Cloud during message delivery.