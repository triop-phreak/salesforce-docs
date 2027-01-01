---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3437f054ea49603580c2e5815165fd07fb09047a1cffd3ad685621207a76dc2
title: Allocate Carbon Credits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_allocate_carbon_credits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_allocate_carbon_credits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8f469756af5678953a68d99ead23451b1c23c9e276d6665ec11ef9e6986c640
description: Create a record for how the carbon credits, or sustainability credits, are allocated by your organization to offset your emissions.
products:
  - Net Zero
release: "264"
---
# Allocate Carbon Credits

Create a record for how the carbon credits, or sustainability credits, are allocated by your organization to offset your emissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34779e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34779e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34779e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Sustainability credits can be one of a variety of instruments used in proving positive environmental benefits, such as carbon credits, renewable energy certificates, and so on.

1. From Carbon Credit Allocations, click **New**.
2. Enter the name of the carbon credit allocation record.
3. Select the annual emissions inventory record associated with the carbon credit allocation; or create an annual emissions inventory record. You must select an annual emissions inventory record that isn’t already associated with a carbon credit allocation record.
4. Save your changes.
    
    A record is created with annual emissions inventory information about the total emissions that must be offset and how the total emissions are calculated from scope 1, scope 2, and scope 3 emissions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note If you override the total scope 1, scope 2, or scope 3 emissions in the annual emissions inventory, the sum of associated emissions activities may not roll up correctly to their respective scopes. We recommend that you maintain the emissions at the emissions activity level because the carbon credit’s are allocated for individual emissions activity. Also, if you have a value for Supplemental Scope 3 Emissions in annual emission inventory, the total scope 3 emissions may not add up from the respective emissions.
    
    For emissions related to each emissions activity, carbon credit allocation item records are automatically created.
5. From the actions menu, click **Allocate**. The Allocate option is available only when you have at least one carbon credit allocation item record.
6. On the Allocate Carbon Credits wizard:
    1. Select the emissions activities that you want to offset using carbon credits. The emissions activities are grouped by scope. Expand the scope to select a specific emissions activity, and click **Next**.
    2. Search for carbon credit projects using the project name or filter the sustainability credit records based on one of the filter values, such as region, country, mitigation type, or project type.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
        
        Note Only sustainability credits in Retired status are displayed for allocation on this page.
        
        Select one or more sustainability credits that you want to use for offsetting, and click **Next**.
    3. Review the carbon credits that are automatically allocated to the selected emissions activities, and, if necessary, update the automatically allocated carbon credits, and click **Finish**.
7. For carbon credit allocation related to each emissions activity, carbon credit distribution records are automatically created.
8. The carbon credit allocation item records are automatically updated with the Total Carbon Credit Allocated (tCO2e) and Net Emissions (tCO2e) values.
    
    To review the carbon credit allocation item and carbon credit distribution records, go to the Related tab.
9. The net emissions are calculated as the difference between the total emissions and the total carbon credits allocated.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note If you need to deallocate carbon credits that have already been allocated, you can create a carbon credit distribution record with negative emissions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note If an annual emissions inventory record is updated after the carbon credits allocation is completed, the updated emissions data is synchronized with carbon credit allocation item records. You can then go to the carbon credit allocation record to allocate additional carbon credits to offset the emissions.