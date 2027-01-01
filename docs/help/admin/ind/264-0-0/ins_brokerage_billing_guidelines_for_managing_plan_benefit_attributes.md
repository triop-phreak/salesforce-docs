---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ff51c0bc3d4628e7d3b5918d474c96b1c6c8030fcbf607bf6e74babf3fcf769
title: Guidelines for Managing Plan Benefit Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_guidelines_for_managing_plan_benefit_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_guidelines_for_managing_plan_benefit_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 355a71688512c1a6d204d0f8aeb8943ef9b381673a1b2d3daea25e66b38094e4
description: Understand the rules governing attribute enforcement, default value behaviors, and UI validation logic when creating or updating plan benefits.
products:
  - Insurance
release: "264"
---
# Guidelines for Managing Plan Benefit Attributes

Understand the rules governing attribute enforcement, default value behaviors, and UI validation logic when creating or updating plan benefits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

## Attribute Enforcement in the UI

- Attributes configured as required must be completed before saving.
- Optional attributes remain non-mandatory.
- Default values are automatically populated during benefit creation.
- Inline validation messages guide users to fix missing inputs.
- On save, the system redirects to the first missing required field for faster correction.
- If a checkbox attribute is configured as required, it is automatically set to true by default. The value is stored, and user input for that field isn't editable.

## Default Value Behavior

Default values are applied only during creation of plan benefits.

During updates:

- Existing values are retained if no new value is provided.
- Default values are not reapplied automatically.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

If an attribute "Is Inclusive of Deductible" is configured as:

- Required
- Boolean (checkbox)

Then:

- It appears as a checkbox in the UI
- The user must select a value before saving
- If left unselected, an error message is displayed