---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 648417cc5e975546f87a10a53df27b29df68311c21fd3c71a38a8478807ee156
title: Considerations for Scheduling Accounting Subledger Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/considerations_for_scheduling_accounting_subledger_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.considerations_for_scheduling_accounting_subledger_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d340a174483df3e849cab10e9980267f02eb6d22c4949718fe7c1e99113fb4a
description: Evaluate your transactions and data needs to determine when to run Accounting jobs.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Considerations for Scheduling Accounting Subledger Jobs

Evaluate your transactions and data needs to determine when to run Accounting jobs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="REQUIRED EDITIONS"><caption>REQUIRED EDITIONS</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Accounting Subledger</td></tr></tbody></table>

Here are some considerations to help you determine the best schedule for your business needs:

- When do most of your transactions happen? If most of them occur from Monday to Friday, running a weekly Accounting Subledger job on weekends makes sense.
- How granular do you want your data to be? A weekly job potentially processes more data while producing less granularity. For example, you enter a US$150 payment for your goods fund on Monday. Then you refund $50 of it on Tuesday, and change its fund to a services fund on Thursday. If the job runs weekly on Sundays, Salesforce generates one $100 payment in the services fund.
- Most accounting teams reconcile their books monthly (or more frequently), so we recommend that you schedule the Accounting Subledger job to run at least one time per month. For example, set up a job run on the first day, the last day, or a few days after the month starts if you need time to finalize data.