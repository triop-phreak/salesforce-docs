---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23f5fd3a6a3c0028762ed4c58fae0b12f20aab644a0a015f40d62cede94c38bf
title: Skip Reversal Logic to Reduce Processing Time
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_skip_reversal_logic_to_reduce_processing_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_skip_reversal_logic_to_reduce_processing_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cf8fc9aedb59629dbd82e5bece42bf34e478f86c7bd76000bc05027ef514624
description: Reduce Accounting Subledger's processing time by bypassing reversal logic and current value field mapping.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Skip Reversal Logic to Reduce Processing Time

Reduce Accounting Subledger's processing time by bypassing reversal logic and current value field mapping.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="REQUIRED EDITIONS AND USER PERMISSIONS"><caption>REQUIRED EDITIONS AND USER PERMISSIONS</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Accounting Subledger</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To enable Skip Reversal Logic: | Manage Accounting Subledger |

With Skip Reversal Logic, Accounting Subledger treats reversals as adjustments and current value field mappings as point-in-time field mappings. It ignores mapping from secondary objects in three-object models and tertiary objects in four-object models. Because all entries use point-in-time values, adjustment journals aren't created when the payment method changes, even if Create Adjustments When Payment Method Changes is turned on.

To make sure that the Skip Reversal Logic setting takes effect, turn it on before you activate your accounting set.

1. From Setup, in the Quick Find box, enter Accounting, and select **Accounting Settings**.
2. Turn on Skip Reversal Logic.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/images/icon_important.png)

Important To see a performance improvement, deactivate and reactivate existing accounting sets after you enable Skip Reversal Logic.