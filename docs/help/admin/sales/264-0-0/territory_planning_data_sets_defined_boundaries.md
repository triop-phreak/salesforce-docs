---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1df046bbaa8bb1c7cb39ad3efe1a2145e4524a117e1a19c573ca87f028af323
title: Allow Assignments to Boundary and Country Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_data_sets_defined_boundaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_data_sets_defined_boundaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17b08ecac4e03f4f1c6be2fbe8ecacf104ca104fa7111dc9c9764765e25cdce4
description: Keep unit assignments consistent across Salesforce, Territory Planning, and Sales Territories. Territory Planning matches boundary and country fields for unit assignments so the assignments stay the same throughout the planning process.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Allow Assignments to Boundary and Country Fields

Keep unit assignments consistent across Salesforce, Territory Planning, and Sales Territories. Territory Planning matches boundary and country fields for unit assignments so the assignments stay the same throughout the planning process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39102e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39102e73 ">To manage Territory Planning options in the Salesforce Maps package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39102e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Click **Configure** next to the Salesforce Maps package.
3. From Territory Planning Data Management, select the option to assign units based on address fields in Salesforce.
    
    ![Territory planning setting for defined boundaries in datasets](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/territory_planning_data_set_defined_boundaries.png)
4. In Territory Planning, create a dataset. Select values for the boundary and country fields where you want units assigned, such as billing postal code and billing country. If your boundary field already includes country information, such as USA\_12345, the country field isn’t required.
    
    ![Creating a dataset with a defined boundary and country](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/territory_planning_data_set_defined_boundaries_create.png)
5. Click **Finish**.
6. Create an alignment using the dataset with defined boundary and country fields, and plot it on the map.
    
    Units are assigned to the boundaries and countries you specified.