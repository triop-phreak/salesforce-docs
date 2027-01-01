---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f1294dbf0cd28b92b97aec29a8aa5d4bdf9b09d71d95862da0ee9b07776bdd5
title: Create a Generated Waste Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_generated_waste_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_generated_waste_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d859429dab4739e8ffc22a809768513cfbb14b680b592600142260f0ec5af68c
description: Create a record for all the waste generated in operations, the waste generated while treating end-of-life products that were sold, and other types of generated waste.
products:
  - Net Zero
release: "264"
---
# Create a Generated Waste Record

Create a record for all the waste generated in operations, the waste generated while treating end-of-life products that were sold, and other types of generated waste.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43416e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43416e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43416e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p>Net Zero Cloud Admin</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero
                Cloud Light</p>
            </td>

          </tr>
        </tbody>
      </table>

These fields are used for calculations:

- Disposed Waste Quantity
- Disposed Waste Quantity Unit
- Stationary Asset Environmental Source
- Scope 3 Emissions Source
- Waste Type
- Disposal Type
- Disposal Site Type

These energy use fields are calculated based on the values you enter and the emissions factors:

- Disposed Waste Quantity in Tonnes
- Scope 3 Upstream Emissions from Waste Generated in Operations (tCO2e)
- Scope 3 Downstream Emissions from End-of-Life Treatment of Sold Products (tCO2e)
- Scope 1 Emissions (tCO2e)

For more information about calculations that are used to generate these values, see [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm).

To create a generated waste record:

1. From Generated Waste, click **New**.
2. Enter a record name.
3. Select a value for either Stationary Asset Environmental Source or Scope 3 Emissions Source.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The emissions factors related to the source are automatically added to this energy use record when you save it. If you select a value for any of the emissions factors, your selection overrides the emissions factors that are related to the source.
4. Select a value for Waste Footprint.
5. Select a value for Scope 3 Carbon Footprint.
6. Enter a value for Waste Disposal Emissions Factors.
7. Select the waste type and the disposal type.
8. Select the type of disposal site:
    
    - If the emissions source is a stationary asset environmental source and disposal site type is **Onsite**, the emissions from waste disposal are accounted as scope 1 emissions.
    - If the emissions source is a stationary asset environmental source and disposal site type is **Offsite**, the emissions from waste disposal are accounted as Scope 3 Upstream Emissions from Waste Generated in Operations (tCO2e).
    - If the emissions source is a scope 3 emissions source and disposal site type is **Offsite**, the emissions from waste disposal are accounted as Scope 3 Downstream Emissions from End-of-Life Treatment of Sold Products (tCO2e).
9. Enter a value for disposed waste quantity and a disposed waste quantity unit.
10. To override the emissions scope allocation for the waste type or the disposal type, specify the carbon emissions scope allocation value.
11. Enter information for any optional fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note To override the calculated values, enter the corresponding supplemental emissions values. For example, if the emissions source is a stationary asset environmental source and disposal site type is **Onsite**, the resultant emissions would be scope 1 emissions, so you must enter the supplemental emissions value in Supplemental Scope 1 Emissions (tCO2e).
12. Save your changes.