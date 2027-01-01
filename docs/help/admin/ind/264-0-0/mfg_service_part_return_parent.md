---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2951864571926b78542e487dc622e12246833973f28a3b631dcbd21306fa020
title: Set Up Service Parts Return in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_service_part_return_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_service_part_return_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 262b39a4f5cf883dcb3109c46d65be2021d12c7a540f1df6792a73d63a06c219
products:
  - Manufacturing
release: "264"
---
# Set Up Service Parts Return in Manufacturing Cloud

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110169e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110169e69 ">To set up Service Parts Return:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110169e69 ">Service Part Return Management permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110169e69 ">To create part return requests on mobile:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110169e69 ">Service Part Return Add on and Service Part Return Management permission sets</td>

          </tr>
        </tbody>
      </table>

1. Assign the Service Part Return Management permission set to admins and service managers, and the Service Part Return Add on permission set to field technicians.
    
    See [Service Parts Return Permissions](https://help.salesforce.com/s/articleView?id=xcloud.aslm_spr_permission_sets.htm&type=5&language=en_US).
2. Set up the Salesforce Field Service mobile app for technicians.
    
    See [Field Service Mobile App Setup](https://help.salesforce.com/s/articleView?id=xcloud.aslm_spr_fsi_app_updates.htm&type=5&language=en_US).
3. Add the New Service Part Return quick action to the Work Order page layout for mobile.
    
    See [Prerequisites for Service Parts Return](https://help.salesforce.com/s/articleView?id=xcloud.aslm_spr_considerations.htm&type=5&language=en_US).

#### See Also

- [Set Up Asset Service Lifecycle Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_asset_service_lifecycle_management.htm&type=5&language=en_US)
- [Service Parts Return](https://help.salesforce.com/s/articleView?id=xcloud.aslm_spr_parent.htm&type=5&language=en_US)
- [Service Parts Return Workflow](https://help.salesforce.com/s/articleView?id=xcloud.aslm_spr_workflow.htm&type=5&language=en_US)
- [Create a Part Return Request Using the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.aslm_spr_create.htm&type=5&language=en_US)