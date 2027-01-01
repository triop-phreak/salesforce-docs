---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d4c89bf534c9102bfc529650081f839a5e9ed1c4563053b38c1c20e0f3331a4
title: Merge Cases in Omni-Channel Queues (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cases_merge_cases_in_omni_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cases_merge_cases_in_omni_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ca0026d6bc53bb78c1bf093bb5a01349e946f2f332c65d39fc107092faa124b
description: Consolidate duplicate records more efficiently. You can merge cases active in Omni-Channel routing as long as a support rep hasn't actively opened.
products:
  - Service Cloud
release: "264"
---
# Merge Cases in Omni-Channel Queues (Beta)

Consolidate duplicate records more efficiently. You can merge cases active in Omni-Channel routing as long as a support rep hasn't actively opened.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Merge Unopened Duplicate Cases in Omni-Channel Queues is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

1. From Setup, in the Quick Find box, enter Case Merge, and then select **Case Merge**.
2. Select the **Enable merging of unopened duplicate cases that are currently active in Omni-Channel routing** checkbox.

![The Merge unopened duplicate cases that are currently queued in Omni-Channel (Beta) option in Case Merge setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/cases_omnichannel_case_merge_preference.png)

Permitted and Blocked Merges

Whether a merge is permitted depends on the current state of the case within the Omni-Channel lifecycle.

- **Permitted states**: You can successfully merge cases when the duplicate records are in these states:
    - **Pending Routing**: A case is assigned to an Omni-Channel queue, but no support reps are currently online or all reps are at capacity. In this state, a Pending Service Routing (PSR) record exists, but no active work has begun.
    - **Assigned**: A case appears in a support rep's Omni-Channel widget, but the rep hasn’t accepted the work item.
- **Blocked states**: Merging is restricted if one or more of the duplicate cases are in an active work state:
    - **Opened**: Once a support rep clicks the Accept icon, the case is considered in progress. This restriction prevents data conflicts and makes sure that a support rep’s active session isn't interrupted or overwritten by a merge performed by another user.

Error Messages

If you attempt to merge a case that is currently being worked on, you receive this error: We couldn't merge these cases. One or more of the duplicate cases is currently being worked on."

To resolve this error, make sure that the support rep currently assigned to the case closes the tab or releases the work item back to the queue.