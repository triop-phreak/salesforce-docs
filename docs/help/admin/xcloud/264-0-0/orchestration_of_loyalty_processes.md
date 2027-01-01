---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a315532669650882741c2566d42530f0c5721536670806a13931182ac9f9bd90
title: Orchestration of Loyalty Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/orchestration_of_loyalty_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.orchestration_of_loyalty_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41c154f256d25523e1d1946068029bee672bce4914f5017f5a4d489712654424
description: You can use batch jobs and data processing engine jobs that appear as invocable actions in the Flow and connect all the loyalty processes (Accrual, Redemption, Point Balance, Qualifying Point Reset, Point of Expiry) together. And you can schedule them to run at regular intervals.
products:
  - Loyalty Management
release: "264"
---
# Orchestration of Loyalty Processes

You can use batch jobs and data processing engine jobs that appear as invocable actions in the Flow and connect all the loyalty processes (Accrual, Redemption, Point Balance, Qualifying Point Reset, Point of Expiry) together. And you can schedule them to run at regular intervals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

You can use the Wait element to allow the user to pause the flow. The paused flow can be resumed when the Flow receives a platform event message raised by Batch Management and Data Processing Engine on completion of the jobs. The Batch Job Status Changed Event is generated after the job is completed. For more information on the flow pause condition and resume events, see [Flow Builder](https://help.salesforce.com/articleView?id=flow_builder.htm&type=5&language=en_US) help.