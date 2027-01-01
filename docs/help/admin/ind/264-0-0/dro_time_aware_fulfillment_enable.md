---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e9094dfc498f63962328496173016dc62c6c8f7c69749f517cc024f8d9f1e99
title: Turn On Time-Awareness
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_time_aware_fulfillment_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_time_aware_fulfillment_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17ec41e3ae46950d245236818ce991efb4e2beb9e849a08a768beb2081b05fc4
description: Dynamic Revenue Orchestrator (DRO) supports both time-agnostic and time-aware data. During decomposition and assetization, time-awareness evaluates timelines to identify changes in fulfillment asset quantities and attributes over time.
products:
  - Revenue Cloud
release: "264"
---
# Turn On Time-Awareness

Dynamic Revenue Orchestrator (DRO) supports both time-agnostic and time-aware data. During decomposition and assetization, time-awareness evaluates timelines to identify changes in fulfillment asset quantities and attributes over time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d242251e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242251e69 ">To define how a product decomposes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242251e69 ">
              <p>Fulfillment Designer</p>
              <p>OR</p>
              <p style="margin-bottom:0;">DRO Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

- Before you enable time-awareness, run the migration scripts that move your existing time-agnostic data to the time-aware model. See [Migrate Fulfillment Assets from Time-Agnostic to Time-Aware](https://help.salesforce.com/s/articleView?id=ind.dro_time_aware_fulfillment_migration.htm&release=264.0.0&type=5 "Attribute values of Fulfillment Asset (FA) records created before time-awareness reflect only the most recent assetization state and not the values that were in effect during each asset state period in the past. When you submit an Amend, Renew, or Cancel order on these assets, decomposition can derive the wrong fulfillment order line item action for the affected period. Also, the resulting fulfillment asset state period (FASP) values can be incorrect.").
- Update your orchestration plans that were designed for time-agnostic data so they can handle the fulfillment order line item outputs that time-aware decomposition generates.
- ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note
    
    - Staged assetization of ramp segments is supported only for time-aware fulfillment assets. For more information, see [Staged Assetize Step](https://help.salesforce.com/s/articleView?id=ind.dro_staged_assetize_step.htm&release=264.0.0&type=5 "Use a staged assetization step to assetize standalone products or product bundles while other order line items are in process.").
    - Once you turn on time-awareness, you can't turn it off.

Time-awareness is turned off by default. To turn it on, complete these steps.

1. From Setup, in the Quick Find box, enter and then select **Dynamic Revenue Orchestrator Settings**.
2. Turn on Time-Awareness.

#### See Also

- [Order Fulfillment With Time-Awareness](https://help.salesforce.com/s/articleView?id=ind.dro_time_aware_fulfillment.htm&release=264.0.0&type=5 "Manage complex, multi-year subscription lifecycles by using time-awareness in fulfillment assets. Instead of using a static snapshot of an asset, time-awareness aligns orchestration with the effective dates of each change, so that additions, cancellations, and renewals of backdated and future-dated orders update only the assets that change in that period.")