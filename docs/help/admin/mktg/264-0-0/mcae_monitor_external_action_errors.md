---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bd1ce232a2910377b1b0b27517d862db8103d9e0124f8bd3f424c0ec67ad737
title: Monitor External Actions Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_monitor_external_action_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_monitor_external_action_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3a3c17c97e180b890637c99fc52ac2bf9cbaa9724f1b33858255dc0d9ae7871
description: Identify, diagnose, and resolve errors from third-party apps tied to your Account Engagement automations using the External Actions Error Table.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Monitor External Actions Errors

Identify, diagnose, and resolve errors from third-party apps tied to your Account Engagement automations using the External Actions Error Table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>all Account Engagement editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14730e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14730e60 ">To access the External Action Errors table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14730e60 ">
              <p>
                <span>Account Engagement Administrator role</span>
              </p>
              <p>OR</p>
              <p style="margin-bottom:0;">A custom role with the General Account Administration permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Account Engagement, select **Admin** | **External Action Errors**.
2. In the Account Engagement Lightning app, select **Account Engagement Settings** | **External Action Errors**.
3. Review each extension’s errors and identify which automations are affected by the errors.
    
    Errors are read-only and sent to Account Engagement by the third-party app extension. To remove errors from the External Action Errors table, fix the errors in the third-party app extension.