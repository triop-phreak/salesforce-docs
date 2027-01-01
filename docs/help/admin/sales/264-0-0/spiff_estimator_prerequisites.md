---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a27ed15d473fbb21bdebb7b56a72efd7ca0cafca2975e9bab9bf5e3950fbe1d2
title: Considerations for Setting Up the Salesforce Spiff Commission Estimator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6eee740efe57797cf3c48a4317b9323434bc4716158095a88d14aa61579a52eb
description: Setting up the Salesforce Spiff Commission Estimator for quotes and opportunities includes several configuration steps and decisions. Before you get started, review some important considerations.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Considerations for Setting Up the Salesforce Spiff Commission Estimator

Setting up the Salesforce Spiff Commission Estimator for quotes and opportunities includes several configuration steps and decisions. Before you get started, review some important considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Environments

The Spiff Commission Estimator is compatible with any Salesforce org that you connect in Spiff, including Salesforce sandboxes.

## Users

Decide how many users can access the estimator, and which users you expect to use it the most. Individual contributors have the biggest impact on their sales deals and they have the most pay variability based on the details of each deal.

## Estimate Basis

As you set up and test, remember that estimates are shown based on each individual that's viewing the opportunity or quote. Estimates don't show who owns the opportunity.

## Object for Commission Estimates

Decide where you want users to see their commission estimates.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89200e112">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89200e115">Considerations</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d89200e112 ">Opportunity</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d89200e115 ">
              <ul>
                <li>Use similar logic and rules as the commission calculations in Spiff. Because you're already syncing opportunities in Spiff, showing commission estimates on the Opportunity object requires minimal extra configuration.</li>

                <li>To estimate commissions using Opportunity data only, instead of including Opportunity Product data, create a field set in Salesforce for storing only the Opportunity fields that are enabled in Designer.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d89200e112 ">Quote</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d89200e115 ">
              <ul>
                <li>Complete extra steps for updating rules that are normally used on the Opportunity object.</li>

                <li>Spiff doesn't always sync quotes automatically, so you must enable automatic sync.</li>

                <li>Reps can create multiple quotes for an opportunity, so they can change deal details and compare commission estimates without changing the opportunity.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d89200e112 ">Both Opportunity and Quote</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d89200e115 ">Give your reps the most flexibility, depending on the plan.</td>

          </tr>
        </tbody>
      </table>

## Components or Payout Rules

Decide which components or payout rules you want to use the estimator for.

If a commission payout rule is based on an individual opportunity or quote and its related line items, that rule is a good candidate for the estimator. The estimator doesn’t support payout rules that measure activity (leads) or counts of opportunities, and anything from external systems.

Different plans can have multiple payout rules for estimation. You can share payout rules with other plans, but the rules used with the estimator can differ between plans. Therefore, before you begin configuration in Spiff, note which payout rules require estimates for each plan.

## Reusing Payout Rules

If you configure Spiff Commission Estimator for the same object that your primary commission payout rules are based on, you can reuse those payout rules with the estimator. Turn on **Exclude from Estimator** in the data filter.

![Exclude from Estimator flag on a data filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_estimator_filter_exclude.png)

For example, consider the default ClosedWon, InPeriod, and InQuarter filters. If one of these filters has this option turned on and the Spiff Commission Estimator uses the filter, Spiff ignores the conditions and falls back to default commission rules for generating the commission estimate.

When you don't want to include a What-If? rule on rep commission statements or if you configure the estimator for a different object than the regular commission payout rule uses, create a separate rule for the estimator. If you don't want to show a What-If? rule on a statement, you can use a ghost rule instead.

#### See Also

- [Add a Salesforce Connector](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_add.htm&release=264.0.0&type=5 "To sync data from Salesforce with Salesforce Spiff, add a connector. You can set up connectors for up to five Salesforce orgs.")
- [Considerations for Ghost Rules](https://help.salesforce.com/s/articleView?id=sales.spiff_rules_ghost.htm&release=264.0.0&type=5 "Ghost rules are payout rules where the output doesn’t contribute to a rep's total commission amount for a statement period. Ghost rules are helpful in situations where you want to start building or testing rules for the next quarter or year, or when you want to perform mid-year plan changes.")
- [Create a What-If? Rule](https://help.salesforce.com/s/articleView?id=sales.spiff_rules_what_if.htm&release=264.0.0&type=5 "Motivate reps to close deals with What-If? rules. Show reps potential commission earnings when they meet the criteria you define in your data filter. For example, let reps see the commission they can earn if they close all pipeline deals for the period.")