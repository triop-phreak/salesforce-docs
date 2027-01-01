---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7d2a030e9b95fa616cf3c1f662b3efb2770ec59c2d31f81a0a675dd41af5cf5
title: Insurance Application for Auto Guide
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_vlocity_insurance_application_for_auto_guide_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_application_for_auto_guide_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e61bab6c8bca5ae9203fe5d0a9e7aca32f14bbabf42910a6a643fc87b01e5789
description: The Insurance Application for Property & Casualty includes a fully functioning policy administration and claims system for multi-auto, multi-driver auto insurance.
products:
  - Insurance
release: "264"
---
# Insurance Application for Auto Guide

The Insurance Application for Property & Casualty includes a fully functioning policy administration and claims system for multi-auto, multi-driver auto insurance.

This Application can be used for reference or as the base for the development of product models and business processes.

This guide orients you to the contents of the org and the business process for auto insurance.

- **[Product Modeling, Rating, and Business Processes](https://help.salesforce.com/s/articleView?id=ind.insurance_product_modeling__rating__and_business_processes_omnistudio.htm&release=264.0.0&type=5)**  
    The first major task a user does in Insurance is **product modeling**. The product models you create define all the products you sell and service, and how Salesforce handles those products.
- **[Auto Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_auto_product_model_omnistudio.htm&release=264.0.0&type=5)**  
    The product model underpins all the business processes used in the Auto line of business. This line of business offers two products namely **Multi Auto** and **Commercial Auto**.
- **[Auto Attribute Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_auto_attribute_catalog_omnistudio.htm&release=264.0.0&type=5)**  
    In this catalog, all attributes used for the Auto line of business are listed by Attribute Category. Each Attribute Category has its own table, which includes attribute codes and the product specs the attributes are used by.
- **[Auto Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_auto_rating_omnistudio.htm&release=264.0.0&type=5)**  
    When we quote and endorse Auto products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages, vehicles, and total premium.
- **[State Models for Property & Casualty Application Suite](https://help.salesforce.com/s/articleView?id=ind.insurance_state_models_for_property_and_casualty_application_suite_omnistudio.htm&release=264.0.0&type=5)**  
    All Property & Casualty Application Suite lines of business use state models to underpin their workflow and claim (underwriting) rules. Vlocity Insurance uses state models to transition a quote, a policy, or a claim from one state to another when a rule evaluates to true.
- **[Issue Policy Business Processes](https://help.salesforce.com/s/articleView?id=ind.insurance_issue_policy_business_processes_omnistudio_2.htm&release=264.0.0&type=5)**  
    We've created an Issue Policy business process that takes a quote and issues an insurance policy. This business process is reused across multiple lines of business.
- **[Renew Policy Business Process](https://help.salesforce.com/s/articleView?id=ind.insurance_renew_policy_business_process_omnistudio_2.htm&release=264.0.0&type=5)**  
    When it's time to renew your policy, you get an email with a renewal link. Then all you have to do is enter some details for the renewal and it's all done. It's that simple! Carry on reading to find out details of this process.
- **[Quote Business Process](https://help.salesforce.com/s/articleView?id=ind.insurance_quote_business_process_omnistudio_2.htm&release=264.0.0&type=5)**  
    We've created a bunch of business processes for you to examine, use as examples, and extend to create your own business processes for auto insurance in Vlocity.
- **[Endorsements/MTAs for Auto Business Processes](https://help.salesforce.com/s/articleView?id=ind.mtas_for_auto_business_processes_uuid-43a0c76d-a65d-b56a-d389-021f62708787.htm&release=264.0.0&type=5)**  
    We've created several policy endorsement/MTA business processes for you to examine, use as examples, and extend to create your own endorsement/MTA business processes for auto insurance in Vlocity.
- **[Cancel Policy Business Process](https://help.salesforce.com/s/articleView?id=ind.insurance_cancel_policy_business_process_omnistudio_2.htm&release=264.0.0&type=5)**  
    The policy cancellation business process lets brokers and policyholders cancel an in-force policy. The policyholder receives a refund for the unutilized premium on the policy, which is calculated based on the policy effective date and the effective date of the cancellation transaction.
- **[Auto Claims Overview](https://help.salesforce.com/s/articleView?id=ind.insurance_auto_claims_overview_omnistudio.htm&release=264.0.0&type=5)**  
    The Auto Application includes a suite of claims functionality that lets an insurer take in First Notice of Loss (FNOL) data, create and update claim records, and adjudicate claims.
- **[Direct Billing and Auto Pay](https://help.salesforce.com/s/articleView?id=ind.insurance_direct_billing_and_auto_pay_omnistudio_2.htm&release=264.0.0&type=5)**  
    Policyholder, agents, and admin users can set up the option of either automatic payments for their insurance premiums or they can have bills sent directly to them and take responsibility of paying them on time.
- **[One-Time Payment for Policy Premium](https://help.salesforce.com/s/articleView?id=ind.insurance_one-time_payment_for_policy_premium_reference_omnistudio.htm&release=264.0.0&type=5)**  
    Policyholder and admin users can now pay monthly or quarterly premiums directly from the policy in the Lex Console. Read on for instructions on how to make a one-time payment.