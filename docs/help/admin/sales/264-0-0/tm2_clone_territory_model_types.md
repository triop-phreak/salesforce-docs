---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7528db21d00fc886bc1bd327331f97502889b1de11d14b65e7673fd9ad1953ab
title: Clone Territory Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_clone_territory_model_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_clone_territory_model_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d79fe70d3bf44dcace6acbbaccf4adec08155846f956e9547888e731ceec52c
description: Test territory characteristics using copies of territory models in Planning, Active, or Archived states. Cloned models include the original’s territories, assignment rules, users, manually assigned accounts, but not leads. When cloning is complete, new models are in Planning state.
products:
  - Sales Cloud
release: "264"
---
# Clone Territory Models

Test territory characteristics using copies of territory models in Planning, Active, or Archived states. Cloned models include the original’s territories, assignment rules, users, manually assigned accounts, but not leads. When cloning is complete, new models are in Planning state.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76324e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76324e72 ">To clone a territory model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76324e72 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Territories</p>
            </td>

          </tr>
        </tbody>
      </table>

If you’re cloning a territory model with assignment rules, make sure that any picklist values referenced in the assignment rules are valid. Deleted or replaced picklist values referenced by assignment rules can cause the cloning process to fail.

Keep in mind that cloned models don’t include leads.

1. Open the territory model you want to clone.
2. Click **Clone**.
3. Define the label and description fields.
4. Click **Save**.
    
    The model state changes to Cloning while Salesforce processes your request. Cloning can take some time, depending on the size and complexity of your model.
    
    During the process, triggers defined against the Territory2Model, Territory2, or UserTerritory2Association objects do not fire.
    
    When the process is complete, we send you an email to let you know.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
    
    Note If you define your custom External ID field as unique, you can’t clone territory models.

#### See Also

- [How Do Permissions for Territories Affect Feature and Data Access?](https://help.salesforce.com/s/articleView?id=sales.tm2_how_access_permissions_work.htm&release=264.0.0&type=5 "Anticipate how permissions for Sales Territories affect administration and provide access to records and data.")
- [Allocations and Considerations for Territories](https://help.salesforce.com/s/articleView?id=sales.tm2_allocations.htm&release=264.0.0&type=5 "Plan your territories with consideration to available allocations and potential performance impact during assignment and rules processing in Sales Territories.")