---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ee6a1187aa213fa1755107c538df9422f69e0b2e703aa41445a7530a4c25a2c
title: Configure User Permissions for Automotive Sales Concierge for Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_ind_sales_conc_for_partners_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_ind_sales_conc_for_partners_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30b07129435d2deba571fe1ff4b5f325cf146058bcc0094b94f3405fae203f64
description: Assign the required permissions to users for enabling the Automotive Sales Concierge for Partners agent.
products:
  - Automotive
release: "264"
---
# Configure User Permissions for Automotive Sales Concierge for Partners

Assign the required permissions to users for enabling the Automotive Sales Concierge for Partners agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82438e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82438e75 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82438e75 ">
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
    4. Under Available Permission Sets, select **Automotive Foundation for Experience Cloud, Automotive Scheduler for Experience Cloud, Criteria Based Search and Filter for Experience Cloud, Data Pipelines Base User, CRM Analytics Plus Admin, Prompt Template User** permission sets, and then click **Add**.
    5. Save your changes.
2. Assign object permissions.
    
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Select the partner user profile that you're editing, and click **Edit**.
    3. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
        
        Note While these configurations are required for a new org, ensure you modify them for established orgs based on the specific objects and fields introduced by existing licenses.
        
        Under Standard Object Permissions, locate these objects and assign the following access.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d82438e194-option" id="d82438e198">Object</th><td style="vertical-align:top;" headers="d82438e194-desc d82438e198">Access</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e194-option" id="d82438e207">Price Book</th><td style="vertical-align:top;" headers="d82438e194-desc d82438e207">Read</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e194-option" id="d82438e216">Vehicle Definition Searchable Field</th><td style="vertical-align:top;" headers="d82438e194-desc d82438e216">Read</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e194-option" id="d82438e225">Dealer Product Searchable Field</th><td style="vertical-align:top;" headers="d82438e194-desc d82438e225">Read</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e194-option" id="d82438e234">Opportunity</th><td style="vertical-align:top;" headers="d82438e194-desc d82438e234">Create, Read, Update</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e194-option" id="d82438e244">Quote</th><td style="vertical-align:top;" headers="d82438e194-desc d82438e244">Create, Read, Update, Delete</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e194-option" id="d82438e253">Appointment Topic Time Slots</th><td style="vertical-align:top;" headers="d82438e194-desc d82438e253">Read</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e194-option" id="d82438e262">Work Type</th><td style="vertical-align:top;" headers="d82438e194-desc d82438e262">Read</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e194-option" id="d82438e271">Work Type Group</th><td style="vertical-align:top;" headers="d82438e194-desc d82438e271">Read</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e194-option" id="d82438e280">Service Appointment</th><td style="vertical-align:top;" headers="d82438e194-desc d82438e280">Create, Read, Update</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e194-option" id="d82438e289">Service Territories</th><td style="vertical-align:top;" headers="d82438e194-desc d82438e289">Read</td></tr></tbody></table>
3. Configure field-level security.
    
    1. In Setup, go to Object Manager.
    2. In the Quick Find box, enter the name of the object, and then select the object.
    3. Select Fields & Relationships.
    4. Select Type, and click Set Field-Level Security.
    5. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
        
        Note While these configurations are required for a new org, ensure you modify them for established orgs based on the specific objects and fields introduced by existing licenses.
        
        Select Visible and deselect Read-Only for the profiles for the following fields on the following objects and save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d82438e339-option" id="d82438e343">Object</th><td style="vertical-align:top;" headers="d82438e339-desc d82438e343">Fields</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e339-option" id="d82438e352">Vehicle Definition Searchable Field</th><td style="vertical-align:top;" headers="d82438e339-desc d82438e352">All fields</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e339-option" id="d82438e361">Dealer Product Searchable Field</th><td style="vertical-align:top;" headers="d82438e339-desc d82438e361">All fields</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e339-option" id="d82438e370">Price Book Entry</th><td style="vertical-align:top;" headers="d82438e339-desc d82438e370">All fields</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e339-option" id="d82438e379">Opportunity Product</th><td style="vertical-align:top;" headers="d82438e339-desc d82438e379">Total Price</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e339-option" id="d82438e389">Vehicle</th><td style="vertical-align:top;" headers="d82438e339-desc d82438e389">Model Year, Last Odometer Reading, Model Name, Make Name, Odometer Reading Unit of Measure, Exterior Color, Current Owner, Trim Level, Manufactured Date</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e339-option" id="d82438e398">Quote</th><td style="vertical-align:top;" headers="d82438e339-desc d82438e398">All fields</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e339-option" id="d82438e407">Quote Line Item</th><td style="vertical-align:top;" headers="d82438e339-desc d82438e407">All fields</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e339-option" id="d82438e416">Time Slots</th><td style="vertical-align:top;" headers="d82438e339-desc d82438e416">Max Appointments</td></tr><tr class=""><th style="vertical-align:top;" headers="d82438e339-option" id="d82438e425">Business Profile</th><td style="vertical-align:top;" headers="d82438e339-desc d82438e425">Service Territory</td></tr></tbody></table>