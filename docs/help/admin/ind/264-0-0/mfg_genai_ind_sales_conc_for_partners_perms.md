---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0403944114ac1b784fa2c2ebe009ff77fd631a4ceff9c6991fef94768f884b80
title: Configure User Permissions for Industries Sales Concierge for Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_ind_sales_conc_for_partners_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_partners_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a6453ab99a9f90d08483318d381ab8224603e1a9ae722d7243247844b716917
description: Assign the required permissions to users for enabling the Industries Sales Concierge for Partners agent.
products:
  - Manufacturing
release: "264"
---
# Configure User Permissions for Industries Sales Concierge for Partners

Assign the required permissions to users for enabling the Industries Sales Concierge for Partners agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the
                Agentforce for Manufacturing add-on or included in Agentforce 1 Manufacturing Edition.
                Requires each user to have the Agentforce for Manufacturing add-on to access the
                action.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25170e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e74 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e74 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Assign permission set licenses.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Select a user.
    3. In the Permission Set Assignments related list, click **Edit Assignments**.
    4. Under Available Permission Sets, select **Manufacturing Foundation for Experience Cloud**, **Criteria Based Search and Filter for Experience Cloud**, **Inventory Search And Transfer, Einstein for Manufacturing**, **Partner Lead Management**, **Prompt Template User**, **Product Catalog Management Partner Community User** permission sets, and then click **Add**.
    5. Save your changes.
2. Assign object permissions.
    
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles** .
    2. Select the partner user profile that you're editing, and click **Edit**.
    3. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
        
        Note While these configurations are required for a new org, ensure you modify them for established orgs based on the specific objects and fields introduced by existing licenses.
        
        Under Standard Object Permissions, locate these objects and assign the following access.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d25170e210-option" id="d25170e214"><strong class="uicontrol">Object</strong></th><td style="vertical-align:top;" headers="d25170e210-desc d25170e214"><strong class="uicontrol">Access</strong></td></tr><tr class=""><th style="vertical-align:top;" headers="d25170e210-option" id="d25170e225">Price Book</th><td style="vertical-align:top;" headers="d25170e210-desc d25170e225">Read</td></tr><tr class=""><th style="vertical-align:top;" headers="d25170e210-option" id="d25170e234">Dealer Product Searchable Field</th><td style="vertical-align:top;" headers="d25170e210-desc d25170e234">Read</td></tr><tr class=""><th style="vertical-align:top;" headers="d25170e210-option" id="d25170e243">Opportunity</th><td style="vertical-align:top;" headers="d25170e210-desc d25170e243">Create, Read, Update</td></tr><tr class=""><th style="vertical-align:top;" headers="d25170e210-option" id="d25170e252">Quote</th><td style="vertical-align:top;" headers="d25170e210-desc d25170e252">Create, Read, Update, Delete</td></tr><tr class=""><th style="vertical-align:top;" headers="d25170e210-option" id="d25170e262">Appointment Topic Time Slots</th><td style="vertical-align:top;" headers="d25170e210-desc d25170e262">Read</td></tr><tr class=""><th style="vertical-align:top;" headers="d25170e210-option" id="d25170e271">Work Type</th><td style="vertical-align:top;" headers="d25170e210-desc d25170e271">Read</td></tr><tr class=""><th style="vertical-align:top;" headers="d25170e210-option" id="d25170e280">Work Type Group</th><td style="vertical-align:top;" headers="d25170e210-desc d25170e280">Read</td></tr><tr class=""><th style="vertical-align:top;" headers="d25170e210-option" id="d25170e289">Service Appointment</th><td style="vertical-align:top;" headers="d25170e210-desc d25170e289">Create, Read, Update</td></tr><tr class=""><th style="vertical-align:top;" headers="d25170e210-option" id="d25170e298">Service Territories</th><td style="vertical-align:top;" headers="d25170e210-desc d25170e298">Read</td></tr></tbody></table>
3. Configure field-level security.
    
    1. In Setup, go to Object Manager.
    2. In the Quick Find box, enter the name of the object, and then select the object.
    3. Select Fields & Relationships.
    4. Select Type, and click Set Field-Level Security.
    5. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
        
        Note While these configurations are required for a new org, ensure you modify them for established orgs based on the specific objects and fields introduced by existing licenses.
        
        Select Visible and deselect Read-Only for the profiles for the following fields on the following objects and save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d25170e348-option" id="d25170e352"><strong class="uicontrol">Object</strong></th><td style="vertical-align:top;" headers="d25170e348-desc d25170e352"><strong class="uicontrol">Fields</strong></td></tr><tr class=""><th style="vertical-align:top;" headers="d25170e348-option" id="d25170e363">Dealer Product Searchable Field</th><td style="vertical-align:top;" headers="d25170e348-desc d25170e363">All fields</td></tr><tr class=""><th style="vertical-align:top;" headers="d25170e348-option" id="d25170e372">Price Book Entry</th><td style="vertical-align:top;" headers="d25170e348-desc d25170e372">All fields</td></tr><tr class=""><th style="vertical-align:top;" headers="d25170e348-option" id="d25170e381">Opportunity Product</th><td style="vertical-align:top;" headers="d25170e348-desc d25170e381">Total Price</td></tr><tr class=""><th style="vertical-align:top;" headers="d25170e348-option" id="d25170e390">Quote</th><td style="vertical-align:top;" headers="d25170e348-desc d25170e390">All fields</td></tr><tr class=""><th style="vertical-align:top;" headers="d25170e348-option" id="d25170e400">Quote Line Item</th><td style="vertical-align:top;" headers="d25170e348-desc d25170e400">All fields</td></tr><tr class=""><th style="vertical-align:top;" headers="d25170e348-option" id="d25170e409">Time Slots</th><td style="vertical-align:top;" headers="d25170e348-desc d25170e409">Max Appointments</td></tr><tr class=""><th style="vertical-align:top;" headers="d25170e348-option" id="d25170e418">Business Profile</th><td style="vertical-align:top;" headers="d25170e348-desc d25170e418">Service Territory</td></tr></tbody></table>