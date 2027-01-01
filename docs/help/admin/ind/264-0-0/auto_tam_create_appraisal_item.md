---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48a679bc4c68e563bde5b161cb95ed77778114a7bf9db66ed92354de60074828
title: Create Appraisal Items in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_tam_create_appraisal_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_tam_create_appraisal_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19f431f0faa9fc7a5c451c30282b6a1dd161d1889e7000d2d7bda009eb6fa985
description: Sales reps can store granular information about vehicles in appraisal item records. You can relate appraisal item records to an appraisal record. Get accurate valuations for your vehicles by specifying any customizations and modifications.
products:
  - Automotive
release: "264"
---
# Create Appraisal Items in Automotive Cloud

Sales reps can store granular information about vehicles in appraisal item records. You can relate appraisal item records to an appraisal record. Get accurate valuations for your vehicles by specifying any customizations and modifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31204e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31204e74 ">To create Appraisal Item records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31204e74 ">Manage Appraisals and Valuations</td>

          </tr>
        </tbody>
      </table>

Make sure your Salesforce admin has added the AppraisalManagementCreateItemAndRelatedRecordsCard flexcard to the Appraisal record page. Also, make sure your admin has set up values for these picklists.

- Registration State
- Make Name
- Model Name
- Model Year
- Trim
- Condition Type
- Ownership Type

See [Custom Picklist Values for Appraisal Management](https://help.salesforce.com/s/articleView?id=ind.auto_tam_setup_custom_picklist_values.htm&release=264.0.0&type=5 "Configure picklist values for certain fields on the objects related to Appraisal Management to enable the simple guided appraisal flow to capture vehicle information precisely.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note

The picklists for Registration State, Make Name, Model Name, Model Year, and Trim fields have a maximum limit of 1000 values in the corresponding Omniscript. [Create a custom Omniscript component](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_custom_lightning_web_component_for_omniscript.htm&type=5&language=en_US) to accommodate more than 1000 values for these picklist fields and meet business requirements.

1. From the App Launcher, search for and select **Appraisals**.
2. Open an appraisal record.
3. On the Get Valuation for an Item card, click **Add Appraisal Item**.
4. For Item Type, select **Vehicle**.
5. Click **Next**.
6. Search for and select a vehicle by using one of these options.
    - For Make and Model, select the model year, the make name, and the model name of the vehicle.
    - For Vehicle Identification Number, enter the vehicle identification number of the vehicle.
    - For Licence Plate Number, select the registration state and enter the license plate number of the vehicle.
7. Click **Next**.
8. Specify additional vehicle details.
    1. Select a trim type.
    2. Enter the mileage.
    3. Select the mileage unit of measure.
    4. Enter the registration ZIP code.
9. Click **Next**.
10. Select the vehicle's condition.
11. Click **Next**.
12. For Is the vehicle customized?, select a value.
    - Yes
    - No
13. For Are there additional accessories in the vehicle?, select a value to indicate if there are add ons that may alter the valuation of the vehicle.
    - Yes
    - No
14. Select the additional accessories that apply.
15. For Ownership Type, select the type of customer's ownership.
    
    For example, a customer can be the second owner of a car.
16. For Customer Asking Value, enter the estimated valuation requested by the customer.
17. Click **Get Valuation**.
    
    Based on the market sources set up by your admin, the vehicle's valuation is generated. You can review the average condition value, rough condition value, and clean condition value of the vehicle from the market sources. Select one of the values as the initial value of your appraisal item.

On the appraisal item record, you can add or modify other details. For example, you can specify the exterior color, manufactured date, purchased date, and whether the handover is completed for the vehicle. Other fields, such as Total Adjustment Value and Final Value, are populated automatically based on the valuations and adjustments.