---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64c30013aa150b5f319d3961d938bba3b07206a69e1f34ec1ee2a757512b2ec2
title: Actual Amount Handling Strategies in Revenue Schedules for Media
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_revenue_schedule_manage_actuals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_manage_actuals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f63b020232b79858af42222204c433f459eaec20a958638cd0720d6fbcc177e7
description: When a publisher executes on a committed order for an opportunity, the actual amounts booked, delivered, and billed to the advertiser may differ at different times of the order tenure. Publishers can choose to manage information about actual amounts in an external billing system or as part of their implementation in their Salesforce instance. Depending on how the publisher decides to manage their actual amounts, either the admin or the system integrator can set up a process to bring back the actual amount information in real-time or in batches in to the revenue schedules.
products:
  - Media
release: "264"
---
# Actual Amount Handling Strategies in Revenue Schedules for Media

When a publisher executes on a committed order for an opportunity, the actual amounts booked, delivered, and billed to the advertiser may differ at different times of the order tenure. Publishers can choose to manage information about actual amounts in an external billing system or as part of their implementation in their Salesforce instance. Depending on how the publisher decides to manage their actual amounts, either the admin or the system integrator can set up a process to bring back the actual amount information in real-time or in batches in to the revenue schedules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Strategy for Adding Actual Amounts in Revenue Schedules When Billing is Managed in Salesforce

Admins can set up a scheduled monthly flow to update the Opportunity Line Item Schedule Actual records at the end of each broadcast or calendar month with the actual amounts for that month. Each Opportunity Line Item Schedule Actual record that's generated for opportunity product schedules consist of the schedule start and end dates, so it is easy to filter the required records for a month and update them with the actual amounts for the month.

## Strategy for Adding Actual Amounts in Revenue Schedules When Billing is Managed Externally

System integrators can use integration resources such as SOAP API and Salesforce Flows to implement an integration between the publisher's external billing system and their Salesforce instance. The integration can find records in the [OpportunityLineItemSchdActual](https://developer.salesforce.com/docs/atlas.en-us.media_developer_guide.meta/media_developer_guide/sforce_api_objects_opportunitylineitemschdactual.htm) object for a particular opportunity product schedule and update the record for the broadcast or Gregorian calendar month for which actual amount information is available in the external billing system.

In case the standard fields of the OpportunityLineItemSchdActual don't meet requirements, the system integrator can work with the admin to add custom fields to the object. For example, if the sales team wants to view the paid amount for schedules, then a field to store the paid amount can be added.

## Sales Team's Visibility into Actual Amounts

After the actual amounts are updated in Opportunity Line Item Schedule Actual records, the sales team can view the actual revenue in the Revenue Schedule component on opportunities.

After the actual amounts are available, the sales team can generate the adjusted amounts for the future schedules. To learn about how adjusted amounts are calculated, see [Adjusted Amount Calculation Logic for Revenue Schedules for Media](https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_learn_logic_adjustment.htm&release=264.0.0&type=5 "When orders are executed, the actual amounts can differ across months. Based on either of the booked, delivered, and billed amounts from previous months, the sales team can automatically get the adjusted amounts for the future schedules. Learn about how adjusted amount is calculated in different scenarios.").