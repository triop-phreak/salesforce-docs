---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8269dea2dfb7aecc56c62cd47a0184f14d4d1f443c59a4e4da1b99e7a5b98674
title: Link and Share Compliance Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_check_compliance_link_share.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_link_share.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 478d29477b85cb5a8d73df93f9d9f05c108f0e29b0f8031caafc18a4909d6140
description: Link compliance items to the logs, models, and model elements they govern, and share them with other users or groups.
release: "264"
---
# Link and Share Compliance Items

Link compliance items to the logs, models, and model elements they govern, and share them with other users or groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>.</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d29849e50">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29849e50 ">To link and share compliance items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29849e50 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Create a compliance item. See [Create Risks, Obligations, and Controls](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_create.htm&release=264.0.0&type=5 "Create the compliance items that represent your rules. A control defines the rule that checks; risks and obligations describe the objectives a control supports.").

You assign a control to a log to operationalize it, but you link a risk or obligation to a log or model to document what it governs. Sharing controls who else can view or edit an item.

1. Link a compliance item to a log or model.
    1. From the Compliance Center, select the item, open its side panel, and use **Process logs** > **Assign process log** for a control, or **Link process log** for a risk or obligation.
    2. To link to a model, click **Link process model**, select the model, and confirm.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
        
        Note You can also link items from the Portal side panel of a log or model and link a control to a specific model element from the **Compliance** tab of the BPMN Editor.
2. Share a compliance item.
    
    1. Select the item and click the share icon.
    2. Enter a username or group, select an access level—**Viewer**, **Editor**, or **Owner**—and click **Apply**.
        
        The shared user or group sees the compliance item in their instance.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
    
    Note To remove access, hover over an entry in the People or groups with access list and click the remove icon.