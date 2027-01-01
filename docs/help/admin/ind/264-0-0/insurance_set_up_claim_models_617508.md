---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e0d7b764b1f13f8fca60eb71b4178a5121b1e7aa1a8c96957e390cfbf448109
title: Set Up Claim Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_claim_models_617508.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_claim_models_617508.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d47885d453c63e08c168996b1f6338c71a30799b001af64254b78d1e39eff980
description: A claim product model is the foundation of your entire claims process. When a claim is filed, the claim is created using the claim product spec as its definition and using the policy to identify available coverages and insured items. A well-planned claim model provides a variety of flexible options for customers, and intuitive and efficient tools for claims adjusters.
products:
  - Insurance
release: "264"
---
# Set Up Claim Models

A claim product model is the foundation of your entire claims process. When a claim is filed, the claim is created using the claim product spec as its definition and using the policy to identify available coverages and insured items. A well-planned claim model provides a variety of flexible options for customers, and intuitive and efficient tools for claims adjusters.

- **[Create Claim Product Models](https://help.salesforce.com/s/articleView?id=ind.insurance_create_claim_product_models_617529.htm&release=264.0.0&type=5)**  
    A claim product model describes a claim that an insurance policyholder can file against an insurance policy.
- **[Policy Terms as Power Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_terms_as_power_attributes_617749.htm&release=264.0.0&type=5)**  
    Enforce policy terms such as limits and deductibles by using power attributes. The "power" in power attributes comes from the extra metadata that you can configure for them. Insurance uses this metadata to track attributes as policy terms, from the product model to the policy record, and then on to claims against the policy.
- **[Configure Rolling or Lifetime Policy Limits and Deductibles](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_rolling_policy_limits_and_deductibles_618842.htm&release=264.0.0&type=5)**  
    Track policies that cap a benefit over a rolling time period. For example, set a limit of two cleanings every 12 months for dental coverage.
- **[Customize the Claim Loss Payment Detail Form](https://help.salesforce.com/s/articleView?id=ind.insurance_customize_the_payment_detail_form_618950.htm&release=264.0.0&type=5)**  
    Each line of business can involve different processes and data entry requirements. Account for these differences by configuring payment detail processes at the coverage spec level. Corresponding payment detail forms can then guide claims adjusters through expected interactions logically and consistently.
- **[Customize the Claim Expense Payment Detail Form](https://help.salesforce.com/s/articleView?id=ind.insurance_customize_the_claim_expense_payment_detail_form.htm&release=264.0.0&type=5)**  
    Each line of business can involve different processes and data entry requirements. Account for these differences by configuring payment detail processes at the coverage spec level. Corresponding payment detail forms can then guide claims adjusters through expected interactions logically and consistently.