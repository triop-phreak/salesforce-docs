---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0a864271f708052d2b2364d194e37ead9da184f08617f3ea44a28f0d8da1bc6
title: Activated Order Submission Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_activated_order_submission_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_activated_order_submission_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7b454cd1746eec5c1b5bc09f97a2f697eaf392dfdf18a29d9d950f69333f68f
description: Review the installed flow and standard action used to submit activated orders to Dynamic Revenue Orchestrator (DRO).
products:
  - Revenue Cloud
release: "264"
---
# Activated Order Submission Components

Review the installed flow and standard action used to submit activated orders to Dynamic Revenue Orchestrator (DRO).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## Flow and Submission Action

The Activated Order Submission to Dynamic Revenue Orchestrator bundle installs a record-triggered flow that uses a standard Salesforce action to submit orders for fulfillment.

  
| Component | Name | Purpose |
| --- | --- | --- |
| Installed record-triggered flow | Submit Order to DRO on Activation | Submits an eligible Revenue Cloud order when its status changes to Activated |
| Standard action used by the flow | Submit Sales Transaction | Submits the triggering order to Dynamic Revenue Orchestrator, which decomposes the order and creates a fulfillment plan based on your fulfillment design |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Use one automatic submission path for each eligible order to avoid duplicate submissions.