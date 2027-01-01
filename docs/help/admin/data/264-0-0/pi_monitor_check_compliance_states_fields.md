---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9c2576542a935515ad99602a86ae9a5586a29238024ec065d575f39579ec9fd
title: Manage Compliance Item States and Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_check_compliance_states_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_states_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a71246fac07f91e4356d9a0a8cbe939f54996b7d31abae46b164dad3617db47e
description: Track each compliance item through its lifecycle with states, and extend items with custom fields.
release: "264"
---
# Manage Compliance Item States and Fields

Track each compliance item through its lifecycle with states, and extend items with custom fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>.</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d14698e50">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14698e50 ">To manage compliance item states and fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14698e50 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Create a compliance item. See [Create Risks, Obligations, and Controls](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_create.htm&release=264.0.0&type=5 "Create the compliance items that represent your rules. A control defines the rule that checks; risks and obligations describe the objectives a control supports.").

States show where a compliance item is in its lifecycle and control how treats the violations it produces. Custom fields let you capture extra attributes beyond the built-in fields when you create an item.

1. Change a compliance item's state by clicking the item, selecting a new state from the dropdown, and clicking **Save**.
    
    - Compliance items move through **Draft**, **Reviewed**, **Validated**, **Suspended**, and **Deprecated**.
    - When you assign a control to a log, the control's state on that log is **Running**, **Testing**, or **Paused**.
    - assigns each violation a state automatically: **Valid** when the control is running, **Testing** when the control is testing or paused, and **Outdated** when the control is deleted from the log.
2. Add a custom field.
    1. From the Portal, click **Settings** > **Manage compliance item fields**.
    2. Enter a name for the field, select which item types it applies to (risk, control, or obligation), and click **Save**.
        
        The custom field is available when you create a compliance item of the selected type.