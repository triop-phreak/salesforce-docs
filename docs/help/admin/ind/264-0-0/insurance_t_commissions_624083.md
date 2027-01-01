---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d8b40ffe64d93add01b019320583bc29bac779c755b4ffc45125db9562e4ccc
title: Track Commissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_commissions_624083.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_commissions_624083.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7722affa901c05a5865dc30a3701763ceeeef47abf149e007a4f9d4fc2bd72c4
description: You can track commissions for agents and insurance products, and gain insight into commissions associated with each stage of the customer journey.
products:
  - Insurance
release: "264"
---
# Track Commissions

You can track commissions for agents and insurance products, and gain insight into commissions associated with each stage of the customer journey.

- Decide how to calculate commissions. You can use flat amounts or fixed rates, rate matrices, Expression Sets, and Integration Procedures that factor in data from external sources.
- Decide which events and transactions trigger a commission calculation, from quotes to sales, renewals to cancellations.
- Create commission schedules that define commission calculations and effective dates.
- Assign commission schedules to producers and insurance products.

As commissionable events occur, services calculate commissions and save them to quotes, policies, producers, and transactions. You can view them in:

- Quotes
    
    ![Quote with Commission Amount highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/comms_quote_details_commamt.png)

- Policies
    
    ![Policy with Total Commission Amount highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/comms_policy_details_totalcomm.png)
    
    ![Policy with Producer Commissions highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/comms_policy_related.png)

- Producers
    
    ![Producer with Producer Commissions highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/comms_producer.png)

Even if you don't assign commission schedules to producers and insurance products, you can use services to generate commissions, adjustments, and overrides ad hoc.

- [InsCommissionService:calculate](https://help.salesforce.com/s/articleView?id=ind.insurance_inscommissionservice__calculate.htm&release=264.0.0&type=5 "Use this service to calculate the commission for a producer.") calculates a commission for a producer using details about the producer, the insurance product, and the commissionable event.
- [InsCommissionService:adjust](https://help.salesforce.com/s/articleView?id=ind.insurance_inscommissionservice__adjust.htm&release=264.0.0&type=5 "Use this service to adjust a Producer Commission amount.") adjusts a commission amount for a producer using an existing Producer Commission record and Commission Schedule.

Here's a high-level look at how the data model is configured for commissions.

- Agencies and offices are set up as Accounts.
- All producers working for an agency are set up as Contacts for the Account. Parent producer codes can be used to set up a producer hierarchy.
- A Commission Schedule represents characteristics of a commission calculation. It specifies calculation type, effective dates, and which types of objects can use the commission schedule.
- A Commission Schedule Assignment links a commission schedule to a specific Product or Producer. It specifies commissionable events, effective dates, and minimum and maximum commission amounts.
- Actions taken for a Quote or Insurance Policy trigger a commissionable event.
    
    - The Quote record stores the Primary Producer and Production Code. The createUpdateQuote service accepts these fields as inputs and adds them to Quote records.
    - The Insurance Policy record stores the Producer and Production Code. The createUpdatePolicy, createPolicyVersion, and createTransaction services accept these fields as inputs and add them to Insurance Policy records.
- The Producer Commission represents the commission earned, or the potential commission for a quote. It’s associated with a Commission Schedule, and can have its own effective dates and minimum and maximum commission amounts. It also specifies:
    
    - Processing Producer, the producer who performed the commissionable event.
    - Producer Production Code, the production code for the producer who performed the commissionable event. The production codes associate a producer's contract with an insurance carrier.
    - Payee Producer, the producer who gets paid for the commissionable event, determined by the Producer Production Code.

- **[Add Commission Schedules and Set Up Tabs to Records](https://help.salesforce.com/s/articleView?id=ind.insurance_add_commission_schedules_and_set_up_tabs_to_records__624154.htm&release=264.0.0&type=5)**  
    Add tabs to record pages so your users can configure commission schedules and view commission assignments.
- **[Create Commission Calculations](https://help.salesforce.com/s/articleView?id=ind.insurance_t_create_commission_calculations_624226.htm&release=264.0.0&type=5)**  
    Automate complex commission calculations with Decision Matrices, Expression Sets, and Integration Procedures. Your commission schedules either reference these calculations or specify flat amounts or fixed rates.
- **[Create Commission Schedules](https://help.salesforce.com/s/articleView?id=ind.insurance_t_create_commission_schedules_624454.htm&release=264.0.0&type=5)**  
    Commission schedules define commission calculations and effective dates. You can create a bunch of commission schedules and have different ones in effect for different producers and insurance products, at different times.
- **[Assign Commission Schedules to Products](https://help.salesforce.com/s/articleView?id=ind.insurance_assign_commission_schedules_to_products_624588.htm&release=264.0.0&type=5)**  
    Commission schedule assignments give you control over who gets commissions, how much, and for what. By viewing commission schedule assignments, producers gain insight into how much they're earning as they issue quotes and close deals.
- **[Assign Commission Schedules to Producers](https://help.salesforce.com/s/articleView?id=ind.insurance_assign_commission_schedules_to_producers_624715.htm&release=264.0.0&type=5)**  
    Commission schedule assignments give you control over who gets commissions, how much, and for what. By viewing commission schedule assignments, producers gain insight into how much they're earning as they issue quotes and close deals.
- **[View Producer Commissions](https://help.salesforce.com/s/articleView?id=ind.insurance_view_producer_commissions_624843.htm&release=264.0.0&type=5)**  
    As commissionable events occur, services calculate commissions and generate Producer Commission records. These show agents how much they’re earning as they issue quotes and close deals, and give insight into the commissions associated with each stage of the customer journey.