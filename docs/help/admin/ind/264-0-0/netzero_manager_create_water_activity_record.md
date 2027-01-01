---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b388c9ccecd4e2de32ee534800829bad54d6b39bf41ab0f01cb9842eb9b899c
title: Create a Water Activity Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_water_activity_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_water_activity_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c028389686b244eb84baef1c30e691f6758e244a52ce0aa912e35dcbdc0c7776
description: Create a record for all of your water-related activities, such as withdrawal, consumption, or discharge of water that is related to your stationary assets.
products:
  - Net Zero
release: "264"
---
# Create a Water Activity Record

Create a record for all of your water-related activities, such as withdrawal, consumption, or discharge of water that is related to your stationary assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48627e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48627e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48627e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

These fields are used for calculations:

- Quantity
- Quantity Unit

These water-related activity fields are calculated based on the values you enter:

- Quantity (m3)
- Cost Per Unit (Cost/m3)

For more information about calculations that are used to generate these values, see [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm).

To create a water activity record:

1. From Stationary Asset Water Activities, click **New**.
2. Enter a record name.
3. To associate the water activity record with a stationary asset, select a value for Stationary Asset Environmental Source. Alternatively, you can create a Stationary Asset Environmental Source record. The environment risk value is updated if its value is associated with the stationary asset record.
4. To associate the water activity record with a water footprint, select a value for Stationary Asset Water Footprint. Alternatively, you can create a Stationary Asset Water Footprint record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The water footprint is not automatically created when you create a new water activity record. Also, the water activities and water footprints are not automatically associated.
5. To associate the water activity record with a service provider, select a value for Service Provider. Alternatively, you can create a Service Provider record.
6. Select the type of water-related activity that is related to the stationary asset.
7. Select the type of water source that is related to the water-related activity. For example, whether water is being consumed or withdrawn, or the destination where the water is being discharged.
8. If the activity type is Discharge, select the type of treatment.
9. Enter information for any optional fields.
10. Save your changes.