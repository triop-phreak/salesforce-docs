---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67fb5ba4a52127fc44a4e0e447610f90858a9a90839aedfe326607360a4fd02e
title: Enable Transaction Journal Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_enable_transaction_journal_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_enable_transaction_journal_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40008d542694a31a953957d48771204bf9fbb9165d50ec1a296fa6bb2591ad6d
description: After you configure accounting sets and complete all of the other requirements, turn on transaction journal creation.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Enable Transaction Journal Creation

After you configure accounting sets and complete all of the other requirements, turn on transaction journal creation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="REQUIRED EDITIONS AND USER PERMISSIONS"><caption>REQUIRED EDITIONS AND USER PERMISSIONS</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Accounting Subledger</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To enable transaction journal creation: | Manage Accounting Subledger |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/images/icon_important.png)

Important Transaction journal creation is turned off by default. Don't turn it on before your Accounting Subledger implementation is complete and tested in a sandbox.

1. From Setup, in the Quick Find box, enter Accounting Settings, and then select **Accounting Settings**.
2. Turn on **Transaction Journal Creation**.