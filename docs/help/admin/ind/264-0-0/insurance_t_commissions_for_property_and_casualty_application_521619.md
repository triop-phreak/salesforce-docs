---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5250c33976315153146d29b9707101b229d19354268d972126dc57bdb178888
title: Commissions for Property and Casualty Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_commissions_for_property_and_casualty_application_521619.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_commissions_for_property_and_casualty_application_521619.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be4c00cd420b0dae00080de712b10b45626dd0e74f44db1b29fac109ce476be7
description: You can now track commissions for agents and insurance products, and gain insight into commissions associated with each stage of the customer journey.
products:
  - Insurance
release: "264"
---
# Commissions for Property and Casualty Application

You can now track commissions for agents and insurance products, and gain insight into commissions associated with each stage of the customer journey.

**Quotes**

As commissionable events occur, services calculate commissions and save them to quotes. You can see the estimated quote commission in the **Details** for each quote.

![Illustrates commissions on the quote](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/comminssions_quote_details.png)

**Products**

You can add tabs to product pages so your users can configure commission schedules and view commission assignments. For instructions on how to do configure commission schedules, see [Add Commission Schedules and Set Up Tabs to Records](https://help.salesforce.com/s/articleView?id=ind.insurance_add_commission_schedules_and_set_up_tabs_to_records__624154.htm&release=264.0.0&type=5 "Add tabs to record pages so your users can configure commission schedules and view commission assignments.").

![Illustrates the Commissions schedule for products.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/product_commissions_schedules.png)

**Policies and Endorsements**

Commissions on policies and endorsements are visible in the policy **Details**.

![Illustrates the producer commisions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_details_commissions.png)

You can also see all the producer commissions for each policy in the **Related** section.

![Illustrates the section in a policy that displays producer commissions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_producer_commissions.png)

**Producers**

Producers can see all their commissions information in the **Commissions** tab.

![Illustrates producer commisions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/producer_commissions_multi.png)

## Commission Calculations

In our flow, we've used the **Producer Commissions** calculation procedure to calculate commissions. Commission schedules either reference these calculations, or specify flat amounts or fixed rates. For instructions on how to create Commission calculation procedures, see [Create Commission Calculations](https://help.salesforce.com/s/articleView?id=ind.insurance_t_create_commission_calculations_624226.htm&release=264.0.0&type=5 "Automate complex commission calculations with Decision Matrices, Expression Sets, and Integration Procedures. Your commission schedules either reference these calculations or specify flat amounts or fixed rates.").

Here's what our calculation procedure does:

1. Performs a matrix lookup to check the rate.
2. Calculates the base commission using the premium and rate.
3. Performs a matrix lookup of the Producer Premium to determine the commission rate.
4. Calculates the override commission using the base commission and commission rate.
5. Calculates the final commission using the base commission and override commission.

## Assign Commission Schedules to Products

Commission schedule assignments give you control over who gets commissions, how much, and for what. You can create as few or as many assignments as you want, though you typically need only three or four per product. If you add multiple assignments, only one can be associated with the same commissionable event, in the same time period.

To assign a commission schedule to a product, see the instructions in [Assign Commission Schedules to Products](https://help.salesforce.com/s/articleView?id=ind.insurance_assign_commission_schedules_to_products_624588.htm&release=264.0.0&type=5 "Commission schedule assignments give you control over who gets commissions, how much, and for what. By viewing commission schedule assignments, producers gain insight into how much they're earning as they issue quotes and close deals.").

## Assign Commission Schedules to Producers

By viewing commission schedule assignments, producers gain insight into how much they're earning as they issue quotes and close deals.

Your org comes with three commission schedules that we've created and used in our workflows:

- EstimatedCommisions - for quoting
- Flat Commissions
- Policy Commissions

We then assigned these commission schedules to our producer persona. The assignments reflect terms defined in the commission schedule, and also specify unique information for the producer: minimum and maximum payments, and which events trigger the calculation of a commission. For example:

- Quotes
- Sales
- Endorsements
- Renewals
- Payments
- Cancellations, which result in returned commissions ("chargebacks")

To assign a commission schedule to a producer, see the instructions in [Assign Commission Schedules to Producers](https://help.salesforce.com/s/articleView?id=ind.insurance_assign_commission_schedules_to_producers_624715.htm&release=264.0.0&type=5 "Commission schedule assignments give you control over who gets commissions, how much, and for what. By viewing commission schedule assignments, producers gain insight into how much they're earning as they issue quotes and close deals.").