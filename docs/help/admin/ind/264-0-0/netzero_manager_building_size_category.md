---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e28b54ec72884ccbec6590e136ed8dc58d9100804a7a0980f671e87e0e41fd64
title: Create a Building Size Category Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_building_size_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_building_size_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97b627b242c0ce53bb5d8fe1ccae3aff2d4deff566a8ab3b9407c5dddfa5583e
description: Building size categories provide ranges for the total building floor sizes across your stationary assets. BEI Builder uses the total building floor area to group your buildings into similar size categories. Before you create a building energy intensity record or use BEI Builder, ensure that you create at least one building size category record.
products:
  - Net Zero
release: "264"
---
# Create a Building Size Category Record

Building size categories provide ranges for the total building floor sizes across your stationary assets. BEI Builder uses the total building floor area to group your buildings into similar size categories. Before you create a building energy intensity record or use BEI Builder, ensure that you create at least one building size category record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37610e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37610e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37610e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

To create a building size category record:

1. From Building Size Categories, click **New**.
2. Enter a name for the building size category.
3. Select an unit of measurement for your building size:
    
    - Square feet
    - Square meters
4. Enter the minimum and maximum sizes for the building.
    
    Size ranges can overlap and be generic across building size category records.
    
    These are the typical size ranges:
    
    - Small (0–9,999 sqft)
    - Medium (10,000–29,999 sqft)
    - Large (30,000–99,999 sqft)
    - Extra Large (100,000–6,500,000 sqft)
5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note When manually creating a building energy intensity record for the first time, add a building size category to the building energy intensity record. The minimum and maximum building size fields on the building energy intensity record don’t populate until you run a recalculation on the building energy intensity record. For more information on building energy intensity recalculations, see [Recalculating a Building Energy Intensity Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_recalc_bei.htm&release=264.0.0&type=5 "Recalculate your building energy intensity records whenever you update your data.").