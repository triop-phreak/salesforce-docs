---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df7660f02e125d54c1c0398d8d664d5f588d8bd47dc5613d58cfb7a1652cb970
title: Visit Execution and Exception Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_visit_execution_and_exception_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_visit_execution_and_exception_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28d9c3f12c74a387ad92764ae81f1e83c85598de64ef24c92a05941e6fd7046d
description: The shelf check that Alpine designed now appears at planned visits. See how a merchandiser answers it, and how the visit summary counts the answers that differ from their targets.
products:
  - Consumer Goods
release: "264"
---
# Visit Execution and Exception Review

The shelf check that Alpine designed now appears at planned visits. See how a merchandiser answers it, and how the visit summary counts the answers that differ from their targets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note This help topic is part of an example that sets up weekly shelf-compliance visits for Alpine Group, a fictional consumer goods company. Alpine has defined its targets, designed its in-store activities, connected them to a visit specification, and scheduled its visits.

## What the Merchandiser Sees

On Monday morning, the merchandiser's visit to NTO Riverside appears under My Visits on the home page of the Consumer Goods Cloud mobile app. The merchandiser opens the visit and starts it. The guided flow lists the visit's activities under Tasks for Today, such as Store Check, Capture Survey, Customer Tasks, and Visit Summary.

Store questions

The store check groups the questions by activity. Conditional questions, also called follow-up questions, appear indented under their parent. Alpine sets Presetting to Last Value on the display question, so Salesforce fills the answer in from the last visit. The merchandiser changes only what's different, and can add photos as proof of execution.

Product questions

For each product, the merchandiser records facings, shelf price, and whether it's on the shelf. Facings and shelf price start at the product's target, so the merchandiser changes only the values that differ. The merchandiser can add products that aren't on the list.

A user can also work through a visit on a desktop, for example to engage with a store remotely. In the Retail Execution Hub app, the Start Execution action opens the visit's Store Survey and Product Survey. The visit's specification decides which activities and questions appear.

## How Exceptions Appear

When the merchandiser opens the visit summary, the Exceptions chart counts the answers that differ from their targets. The chart has four bars: Facing, Price, Distribution, and Out-of-Stock. Alpine's targets drive the Facing and Price bars. The chart appears on the Summary tab and in the sidebar of the visit page, and it stays there after the visit is completed. It shows counts, not product names.

At NTO Elm Street, a Medium store, the targets for Alpine Sparkling Water are four facings and $5.99. If the merchandiser changes the facings to two and the price to $5.49, the chart shows one Facing exception and one Price exception. An answer above the target counts too. For example, six facings against a target of four is an exception. An answer left at the target isn't an exception. At NTO Riverside, a Big store, the same product is measured against eight facings and $5.49, so the store format decides the target.

![Product Survey tab showing Alpine Sparkling Water (ALP-SW-001) at 2 facings and 5.49, beside an Exceptions chart with one Facing exception and one Price exception](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/store_visit_06_product_survey_exceptions.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note

If every bar shows zero even though answers differ from their targets, the visit has no targets to compare against. Check that the store's format has a listing module with targets and that Include Assortments is turned on for the definition.

Also check that the Facings and Shelf price questions each have an Assessment KPI and Presetting set to Target Value. To fix the problem, deactivate the definition, change the setting, and activate it again. Then check a visit that hasn't started yet.

The merchandiser reviews the summary, adds more store photos if needed, and confirms that every required section is complete. Ending the visit changes its status to Completed.

## Steps in the Example

Previous: [Weekly Visit Scheduling](https://help.salesforce.com/s/articleView?id=ind.cgre_weekly_visit_scheduling.htm&release=264.0.0&type=5 "Automatic visit planning turns a schedule into a week of visits for each merchandiser. See how a fictional company decides who visits which store, when, and how often.")

## Learn More

- [Execute Visits on Desktop](https://help.salesforce.com/s/articleView?id=ind.cgre_execute_visits_on_desktop.htm&release=264.0.0&type=5 "The Retail Execution Hub app supports visit execution without a store visit. You can access few visit execution mobile capabilities on a desktop to monitor and engage with your stores remotely.")
- [Execute a Visit Using Guided Flow](https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_guided_flow.htm&release=264.0.0&type=5 "Streamline your on-site execution with Guided Flow. Guided Flow organizes visit tasks into structured activities, providing real-time visibility into your overall visit context and progress. Move seamlessly between activities, capture required field data, and complete visits efficiently from a single, unified view.")
- [Visit Summary](https://help.salesforce.com/s/articleView?id=ind.cgre_visit_summary.htm&release=264.0.0&type=5 "Inspect store performance and validate data prior to visit completion.")