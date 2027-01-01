---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66c9e2b33c67d6217b38d92ba3fbf5d464edb54d9cc53b53797323f18e3c9623
title: Data Flows in Accounting Subledger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_data_flows_in_accounting_subledger.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_data_flows_in_accounting_subledger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 540df2acd9337c2259b0559f56fe3e0f74ce2a9ec08805bdae806ea755fce1cf
description: Accounting Subledger consolidates data between your Salesforce CRM financial data and your accounting system.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Data Flows in Accounting Subledger

Accounting Subledger consolidates data between your Salesforce CRM financial data and your accounting system.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="REQUIRED EDITIONS"><caption>REQUIRED EDITIONS</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Accounting Subledger</td></tr></tbody></table>

![Diagram of Accounting Subledger data flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/accounting_subledger/images/asl_data_flows.png)

1. You capture all of your financial data in Salesforce, such as ticket revenues, purchase expenses, donations, or pledges.
2. After you [set up and configure](https://help.salesforce.com/s/articleView?id=sfdo.asl_plan_implementation.htm&release=264.0.0&type=5 "Learn about the general required steps for a successful implementation.") Accounting Subledger (accounting sets, accounting field mappings, scheduled job, and so on), we create transaction journal records for all eligible records.
3. The data is now ready for you to bring into your accounting system via reports, a custom integration, or a middleware solution.