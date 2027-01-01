---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fd2dfdb629419e15d567e4c05c2b41004e459b2168dd4c2f4f1cf0bd22be60b
title: Create a Record for Scope 3 Carbon Footprint
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_calculate_scope3_carbon_footprint.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_scope3_carbon_footprint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 002ff7440eb40e4aa673943a2bb2185f9fb8cf97e30aacb83f96b083cc668b9c
description: Create carbon footprint records related to the emissions based on the energy use records.
products:
  - Net Zero
release: "264"
---
# Create a Record for Scope 3 Carbon Footprint

Create carbon footprint records related to the emissions based on the energy use records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13694e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13694e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13694e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Scope 3 Carbon Footprints, click **New**.
2. Enter a record name.
3. To indicate the workflow status of the record, select a footprint stage.
4. Enter a stationary asset environmental source value.
5. Enter the scope 3 emissions source.
    
    When consolidating emissions, the carbon footprint is associated with the account name selected on the stationary asset environmental source.
6. If you’re accounting for multiple companies in a single Salesforce org, to consolidate emissions across all companies in your organizational structure, select the annual emissions inventory of the parent company.
7. Enter information for any optional fields.
8. To adjust emissions inputs for factors that aren’t explicitly defined, enter a supplemental scope 3 emissions (tCO2e) value.
9. Save your changes.
10. To view the related energy use records, click **Related**.
11. To add new energy use records for this carbon footprint, in the Energy Uses section, click **New**.
    
    The Details page is updated with the total energy use summary information.

These carbon footprint fields are calculated based on the input values and the emissions factors:

- Scope 3 Emissions from Capital Goods (tCO2e)
- Scope 3 Emissions from Downstream Leased Asset (tCO2e)
- Scope 3 Emissions from Downstream Transportation Distribution (tCO2e)
- Scope 3 Emissions from End-Life Treatment of Sold Product (tCO2e)
- Scope 3 Emissions from Franchise (tCO2e)
- Scope 3 Emissions from Fuel and Energy-Related Activity (tCO2e)
- Scope 3 Emissions from Investments (tCO2e)
- Scope 3 Emissions from Processing Sold Products (tCO2e)
- Scope 3 Emissions from Purchased Goods Services (tCO2e)
- Scope 3 Emissions from Upstream Leased Assets (tCO2e)
- Scope 3 Emissions from Scope 3 Upstream Transportation Distribution (tCO2e)
- Scope 3 Emissions from Use of Sold Products (tCO2e)
- Scope 3 Uncategorized Emissions (tCO2e)
- Scope 3 Emissions from Waste Generated in Operations (tCO2e)
- Scope 3 Emissions from Employee Commuting (tCO2e)
- Total Scope 3 Downstream Emissions (tCO2e)
- Total Scope 3 Emissions from Business Travel (tCO2e)
- Total Scope 3 Upstream Emissions (tCO2e)
- Total Scope 3 Emissions (tCO2e)

For more information about calculations that are used to generate these values, see [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm).