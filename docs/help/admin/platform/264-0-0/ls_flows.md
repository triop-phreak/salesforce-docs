---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9de7e0594b1a6dcef306b63f8bd48c2cd48a288b19a24cc0bad5b533f026369
title: Salesforce Scheduler Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc6a8e60f843bf104550cb84c2780843d8e87c332fb39208fc4640541b680fc4
description: Salesforce Scheduler includes standard flow templates that are specific to scheduling inbound and outbound customer appointments. Use the provided Salesforce Scheduler flows or customize them according to your company’s needs.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Salesforce Scheduler Flows

Salesforce Scheduler includes standard flow templates that are specific to scheduling inbound and outbound customer appointments. Use the provided Salesforce Scheduler flows or customize them according to your company’s needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Keep these considerations in mind when using Salesforce Scheduler flows:

- In orgs created in Winter ’22 or later, you can’t assign the Run Flows permission to the Guest User and Experience Cloud External User profiles. Instead, you can give them permissions to run specific flows.
- If you’re building an Experience site using Salesforce Scheduler standard flows, drag the components directly into the Experience Builder. Using the flow components in custom components within the Experience Builder can cause errors. To build a customized website, use Lightning Out or Salesforce Scheduler APIs.
- Ensure that the Lightning runtime is enabled for flows.

#### See Also

- [_Trailhead_: Automate Your Business Processes with Flow Builder](https://trailhead.salesforce.com/en/content/learn/trails/automate_business_processes)