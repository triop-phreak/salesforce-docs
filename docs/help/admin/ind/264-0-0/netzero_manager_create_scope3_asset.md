---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffb90882fd64c57d5123b8f7ad0fb0db9cfdbe7c3e7c96a2133a8b906cc29068
title: Add a Record for Each Scope 3 Emissions Source
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_scope3_asset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_scope3_asset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfbced0d6ff53c057c5c70979d518eec4c0f09cef04ab3864b1bf3309de3f4f0
description: A scope 3 activity that is the source of greenhouse gas emissions is considered a scope 3 emissions source. When you create an energy use record, you can associate the scope 3 emissions source with the record to track carbon sources by activity.
products:
  - Net Zero
release: "264"
---
# Add a Record for Each Scope 3 Emissions Source

A scope 3 activity that is the source of greenhouse gas emissions is considered a scope 3 emissions source. When you create an energy use record, you can associate the scope 3 emissions source with the record to track carbon sources by activity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10110e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10110e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10110e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Scope 3 Emissions Sources, click **New**.
2. Enter a scope 3 name.
3. Select the account name of the company, its subsidiary, or its business unit.
    
    If you’re accounting for multiple companies in your organizational structure, specifying the account name for an emissions source helps to consolidate emissions from a particular operation.
4. For the type of activity that is causing the emissions, enter a scope 3 emissions source type value, such as business travel.
5. Select an emissions factor based on the scope 3 emissions source type.
6. Select a business region.
    
    Your selection determines the filters in the Climate Action Dashboard (CRM Analytics dashboard).
7. Enter information for any optional fields.
8. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note
    
    From the Related tab, if you create any record, the asset is automatically related to that record.