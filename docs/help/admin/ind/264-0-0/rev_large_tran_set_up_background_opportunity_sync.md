---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 317ef526914ffa27f0e3b138b13a6c50550e40a0b6e6ea2fa27e599c68107708
title: Set Up Background Opportunity Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_set_up_background_opportunity_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_set_up_background_opportunity_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 995d5d4276d54c9a6d404b8d724a076f66d0fdcf57a932f5299934235a9fd2c0
description: Turn on asynchronous quote-to-opportunity sync, create the sync flow, and add the Initiate Sync button so reps can sync quotes with up to 15,000 lines without waiting.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Background Opportunity Sync

Turn on asynchronous quote-to-opportunity sync, create the sync flow, and add the Initiate Sync button so reps can sync quotes with up to 15,000 lines without waiting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94208e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94208e79 ">To manage quotes and orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94208e79 ">Manage Revenue Cloud</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Revenue Settings**.
2. Turn on Asynchronous Processing for Quote to Opportunity Sync .
3. Create a flow that runs post-save tasks for a specified quote record to synchronize details with its related opportunity when a quote save event record is created.
    1. From Setup, in the Quick Find box, find and select **Flows**.
    2. Select **New Flow**.
    3. Configure the flow to trigger when your team wants the sync to run, using the elements required for your specific flow.
        
        For example, trigger on a quote status change to a terminal status such as Approved, or run on a scheduled interval overnight. To decide whether to invoke the sync, check whether the IsSyncing field is enabled on the quote.
    4. To decide whether to invoke the sync, check whether the IsSyncing field is enabled on the quote. In the example, the quote has its syncing flag enabled before proceeding to call the Sync Quote to Opportunity invocable action.
        
        ![Example of a platform event triggered Sync Quote to Opportunity flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/15k/rev_sync_quote_opportunity_flow.jpg)
4. Save the flow and select **Activate**.