---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a317451cd3068c96b4acd3db969d108313f5c7006162198680a291a679ea0661
title: Considerations for Policy and Underlying Structure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_considerations_policy_structure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_considerations_policy_structure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eed9745a2b1818aacda6397b5d4ed0175886f06e636a32bd4bccb7ad85a1d72d
description: Insurance policies can represent highly complex real-world risk structures involving multiple insured entities, assets, and coverages. Agency Billing is designed to work with this inherent complexity by leveraging the flexibility of the FSC Insurance data model. Understanding how policy structures are modeled and how billing interacts with those structures is essential to ensure accurate and predictable billing outcomes.
products:
  - Insurance
release: "264"
---
# Considerations for Policy and Underlying Structure

Insurance policies can represent highly complex real-world risk structures involving multiple insured entities, assets, and coverages. Agency Billing is designed to work with this inherent complexity by leveraging the flexibility of the FSC Insurance data model. Understanding how policy structures are modeled and how billing interacts with those structures is essential to ensure accurate and predictable billing outcomes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

## Policy Structure

Insurance policies can be modeled in a wide variety of structures depending on the line of business and the nature of the risk being insured. The FSC Insurance data model supports most standard and complex policy hierarchies commonly used in the insurance industry. Typical examples include:

- A policy with one or more coverages, such as personal health insurance or aggregated group health insurance where individual members aren’t tracked.
- A group health policy insuring multiple members, with each member having their own set of coverages.
- A group health policy that includes both members and dependent members, each with their own coverages.
- A commercial policy covering multiple assets, such as office buildings and warehouses, where each asset has its own coverages.
- A commercial policy with a mix of general coverages that apply across all assets and specific coverages applied to individual assets, such as in a commercial auto policy.
- Complex commercial policies that include general coverages alongside asset-level and member-level coverages.
- Highly complex policies that include general coverages, asset-specific coverages, and members associated with those assets, each with their own coverages, such as a personal auto policy.
- Variations where general coverages exist alongside member-level coverages, with assets associated to those members, such as in certain pet insurance models.
- Overall, the insurance policy data model is flexible enough to represent nearly all common and advanced policy structures required for Agency Billing.

## Insurance Policy Surcharge to Model Taxes and Fees

The Insurance Policy Surcharge object plays a critical role in Agency Billing and is used to model both taxes and fees. In the current Agency Billing design, surcharge records applied on terminal (leaf) level of the policy hierarchy, such as at coverage level are considered for billing.

For example, if multiple surplus lines taxes apply to a specific cyber liability coverage, each tax is modeled as a separate surcharge record associated with that coverage. This approach ensures accurate calculation, transparency, and traceability of taxes and fees during billing and invoicing.