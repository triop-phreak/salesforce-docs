---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0201280ee6dce0a3f4e4219f2943f3e5de95e4fce0887de50fef40851d3e126d
title: Create a Water Footprint Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_calculate_water_footprints.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_water_footprints.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc6ae53500909ce61065e12187d7e091be1f6ff3ae71b3db338565458c78fb3e
description: Create a record for the total volume of water from your water-related activities, such as withdrawal, consumption, or discharge that are related to your stationary assets. Additionally, water footprints quantify the intensity of these activities using the aggregated water activity records.
products:
  - Net Zero
release: "264"
---
# Create a Water Footprint Record

Create a record for the total volume of water from your water-related activities, such as withdrawal, consumption, or discharge that are related to your stationary assets. Additionally, water footprints quantify the intensity of these activities using the aggregated water activity records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32943e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32943e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32943e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

By calculating the total volume of water from the water-related activities, such as withdrawal, consumption, or discharge that are related to the stationary assets, you can generate the water footprint.

These fields are used for calculations:

- Total Consumption (Ml)
- Occupied Floor Area
- Employee Count
- Total Units Manufactured
- Total Withdrawal (Ml)
- Total Discharge (Ml)
- Previous Year Water Footprint

These fields are calculated based on the associated water activity records you enter:

- Total Withdrawal (Ml)
- Total Discharge (Ml)
- Total Consumption (Ml)
- Total Cost
- Floor Area Consumption Intensity (m3/m2)
- Employee Consumption Intensity (m3/employee)
- Production Volume Consumption Intensity (m3/product)
- Floor Area Withdrawal Intensity (m3/m2)
- Employee Withdrawal Intensity (m3/employee)
- Production Volume Withdrawal Intensity (m3/product)
- Floor Area Discharge Intensity (m3/m2)
- Employee Discharge Intensity (m3/employee)
- Production Volume Discharge Intensity (m3/product)
- High Stress Consumption Percentage
- Extreme Stress Consumption Percentage
- High Stress Withdrawal Percentage
- Extreme Stress Withdrawal Percentage
- Withdrawal Intensity Variance Percentage
- Consumption Intensity Variance Percentage
- Discharge Intensity Variance Percentage

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Net Zero Cloud outputs water consumption and similar metrics in units of megaliters (Ml).

For more information about calculations that are used to generate these values, see [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm).

To create a water footprint record:

1. From Stationary Asset Water Footprints, click **New**.
2. Enter a record name.
3. To associate the water footprint with a stationary asset, select a value for Stationary Asset Environmental Source. Alternatively, you can create a Stationary Asset Environmental Source record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The water footprint isn’t automatically created when you create a new water activity record. Also, the water activities and water footprints aren’t automatically associated.
4. Enter the previous year water footprint value.
5. To indicate the workflow status of the record, select a footprint stage.
6. To indicate the water reserve available for all the related water-related activities, enter a total storage value.
7. Enter a value for employee count and its associated unit.
8. Enter a value for occupied floor area and an occupied floor area unit.
9. Enter a value for total floor area and a total floor area unit.
10. Enter information for any optional fields.
11. Save your changes.
    
    A water footprint item record is automatically created for unique combinations of Activity Type, Activity Source Type, and Baseline Stress. The item record aggregates the water activity quantities of the underlying activity records based on the total volume of water from each water-related activity, such as withdrawal, consumption, or discharge, related to the stationary assets and the environmental risk records. Each water activity record is a child record of the Stationary Asset Water Footprint object.
12. To view the water footprint item records, go to the Related tab.
    
    In the water footprint item record, these fields are used for calculations:
    
    - Activity Type
    - Quantity (Ml)
    - Total Withdrawal (Ml)
    - Total Discharge (Ml)
    - Total Consumption (Ml)
    
    This field is calculated based on the values:
    
    - Water Activity Percentage
    
    For more information about calculations that are used to generate these values, see [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm).