---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebd7926d52f15b47d95b5808c02ede3c85020d05d26e6da7689cc436e616665a
title: Policy Management in Insurance Brokerage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_policy_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_policy_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe4c57ee62978da60b833ed274fba9c3af8d425181eb74e4c36b2bd77b9620ff
description: Rate plans, define benefit eligibility, set up contribution plans, and manage plan benefits.
products:
  - Insurance
release: "264"
---
# Policy Management in Insurance Brokerage

Rate plans, define benefit eligibility, set up contribution plans, and manage plan benefits.

- **[Product Modeling](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_intro.htm&release=264.0.0&type=5)**  
    Policies, coverages, and benefits are modeled as products by using specific record types, such as root product, coverage specification, and benefit specification. During product modeling, you create a hierarchical model where coverages are nested under policies and benefits are nested under coverages. During modeling, all of these entities are modeled as products.
- **[Insurance Policy Lightning Web Component for Brokerage](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_policy_lwc.htm&release=264.0.0&type=5)**  
    The Insurance Policy Lightning web component (LWC) gives insurance brokerage users quick access to important policy information directly on the Insurance Policy record.
- **[Insurance Benefits Eligibility Definitions](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_benefit_eligibility_definitions.htm&release=264.0.0&type=5)**  
    Create Insurance Benefits Eligibility definitions at the account level to use them on Insurance Policy or Insurance Policy Coverage records with or without group classes. To define eligibility of employee groups for a coverage or policy, use eligibility definitions and group classes on that specific coverage or policy.
- **[Insurance Rate Plan](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_rate_plan.htm&release=264.0.0&type=5)**  
    Rate plans represent the cost of the insurance policy for the client and are typically described in terms of premium or fees. However, in some scenarios, they are described in terms of fully insured equivalent premium.
- **[Insurance Contribution Plan](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_contribution_plan.htm&release=264.0.0&type=5)**  
    The insurance contribution plan for an insurance policy defines the contribution amount by an employee and employer for the insurance coverage. Contribution amounts differ depending on the tier that the plan belongs to. The contribution line items represent information about each contribution that an employee makes towards their insurance.
- **[Plan Benefits Information](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_plan_benefits.htm&release=264.0.0&type=5)**  
    Configure plan benefit information such as medical, vision, life, and disability. Track corresponding plan benefit information on insurance policies such as limits, deductibles, copays, and coinsurance for accurate tracking of client plan information.