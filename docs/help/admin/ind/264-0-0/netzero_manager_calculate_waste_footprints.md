---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b3b2c123419a8340348a0c4767cd46331c2b4fd30bd3aefeac207978abaffd0
title: Create a Record for Waste Footprint
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_calculate_waste_footprints.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_waste_footprints.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85b7b26256bfa6ac2277de07d37ce1481ea52749ed15fc7f6c05a03ccc47531b
description: Create waste footprint records related to the emissions based on the related generated waste records.
products:
  - Net Zero
release: "264"
---
# Create a Record for Waste Footprint

Create waste footprint records related to the emissions based on the related generated waste records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22092e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22092e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22092e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Waste Footprints, click **New**.
2. Enter a record name.
3. Enter the stationary asset environmental source.
    
    When consolidating emissions, the waste footprint is associated with the account name selected on the source record.
4. If you’re accounting for multiple companies in a single Salesforce org, to consolidate emissions across all companies in your organizational structure, select the annual emissions inventory of the parent company.
5. To indicate the workflow status of the record, select a footprint stage.
6. To adjust emissions inputs for factors that aren’t indicated on the record types, enter values for these fields:
    
    - Supplemental Scope 3 Upstream Emissions from Waste Generated in Operations (tCO2e)
    - Supplemental Scope 3 Downstream Emissions from End-of-Life Treatment of Sold Products (tCO2e)
    - Supplemental Scope 1 Emissions (tCO2e)
7. Enter information for any optional fields.
8. Save your changes.
9. To view the related generated waste records, click **Related**.
10. To add new generated waste records for this asset category, in the Generated Waste section, click **New**.
    
    The Details page is updated with the total generated waste summary information.

These generated waste fields are calculated based on the values you enter and the emissions factors:

- Generated Waste Detail Record Count
- Total Waste Quantity in Tonnes
- Scope 3 Upstream Emissions from Waste Generated in Operations (tCO2e)
- Scope 3 Downstream Emissions from End-of-Life Treatment of Sold Products (tCO2e)
- Scope 1 Emissions (tCO2e)

For more information about calculations that are used to generate these values, see [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm).

- **[Calculate Waste Footprint Items](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_waste_footprint_items.htm&release=264.0.0&type=5)**  
    Aggregate the waste quantity grouped by waste type and disposal type, which is generated either as part of operations or during the end-of-life of a product.