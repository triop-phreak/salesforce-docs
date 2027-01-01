---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76c113bfe95baf6a4455b6f4c09b95ddf74edbb650622e668db6b13a8fbc0567
title: Customize the Expense Item Form to Enhance Usability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_customize_the_expense_line_item_form_to_enhance_usability.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_customize_the_expense_line_item_form_to_enhance_usability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b4dcf5d553e6a56a8e3199d8c7b1abfa9dd9564a91f6e956b129a9a3950def9
description: Claims adjusters can process expenses more efficiently by using forms that show only the attributes specific to coverage in the expense line item form.
products:
  - Insurance
release: "264"
---
# Customize the Expense Item Form to Enhance Usability

Claims adjusters can process expenses more efficiently by using forms that show only the attributes specific to coverage in the expense line item form.

The **New Expense Item** form sends users through a logical flow of information, showing:

- **Coverage**, **Description**, and **Payee** first along with **Benefit Type**, if it’s part of the coverage spec.
- Custom fields
- **Expense Amount**

Here's an example of payment details for Auto Car coverage. The Auto Car collision coverage spec is associated with a custom field set that has an **Expense Category** field.

![An illustration of the Expense Category field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/insurance_rn_expenselineitemform.png)

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package.

**Why:** Each line of business can involve different processes and data entry requirements. Account for these differences by configuring expense payment processes at the coverage spec level. Then corresponding expense item forms can guide claims adjusters through expected interactions logically and consistently.

**How:** Configure a custom field set on the Claim Coverage Payment Detail object. To associate the custom field set with a Coverage Spec, use the **Insurance Configuration Setup** custom setting. After you complete the configuration tasks, the payment detail form shows the custom fields that are associated with the selected coverage.