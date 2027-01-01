---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5ab7e61ffd48bdb43df8833988891b3bb9ace75cd1a18cf6f0f72db8719c5bb
title: Set Up Asset Scheduling for Intelligent Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_asset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_asset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93cd52204aa1ef5fdbaf28e3b11699b644462bb1c0b7de841554cd880750d1c9
description: Provide schedulers a way to efficiently book rooms, equipment, and other assets exclusively or along with providers. Create the required asset records, set up your back-end scheduling system for asset scheduling, and add asset scheduling to the Intelligent Appointment Management console.
products:
  - Health
release: "264"
---
# Set Up Asset Scheduling for Intelligent Appointment Management

Provide schedulers a way to efficiently book rooms, equipment, and other assets exclusively or along with providers. Create the required asset records, set up your back-end scheduling system for asset scheduling, and add asset scheduling to the Intelligent Appointment Management console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136368e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136368e69 ">To use Intelligent Appointment Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136368e69 ">Health Cloud Appointment Management</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136368e69 ">To edit Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136368e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. If you haven’t already done so, add the Asset Type field to the asset page layout.
2. For a user that adds bookable and non-bookable assets, enable field-level security for the Active and Available to Schedule asset type fields.
    1. In Object Manager, find and select **Asset Types**.
    2. In Fields & Relationships, select **Active**.
    3. Click **Set Field-Level Security**.
    4. Select the **Visible** checkbox for the user profile that adds bookable and non-bookable assets.
    5. Save your changes.
    6. In Fields & Relationships, repeat the steps to make the **Available to Schedule** field visible to users.
3. Create asset type, asset, and work type asset type records.
    
    1. From the App Launcher, find and select **Asset Types**. Click **New**. In an asset type, set up a relationship between a type and a subtype by specifying a parent asset type. Also specify whether assets of this type can be scheduled. For example, for asset types such as rooms, select **Available to Schedule**. For asset types such as wheelchairs and canes, keep Available to Schedule deselected. Select the **Active** checkbox.
    2. From the App Launcher, find and select **Assets**. In an asset, for Account, enter the facility associated with the asset. Specify an asset type.
    3. From the App Launcher, find and select **Work Type Asset Types**. In a work type asset type, link a work type to an asset type.
    
    For example, to represent an MRI machine:
    
    - Create an asset type called MRI. Select **Available to Schedule** and **Active**.
    - Create another asset type called Closed MRI. For Parent Asset Type, enter MRI. Select **Available to Schedule** and **Active**.
    - Create an asset called MRI Machine 1. For Account, enter the facility associated with the asset. For Asset Type, enter **Closed MRI**.
    - Create a work type asset type called MRI Imaging-Closed MRI that associates the MRI Imaging work type with the Closed MRI asset type.
    
    After you set up these records, when you schedule an MRI imaging appointment, you can filter for MRI or Closed MRI asset types. The asset filters in the Intelligent Appointment Management console show up to two levels of asset types.
4. If you use Salesforce Scheduler, set up assets for scheduling.
    1. Create and assign shifts to assets.
    2. In Object Manager, in the Service Resource page layout, add the Asset field.
    3. Set up assets as service resources. For Resource Type, select **Asset**. Select the Active checkbox.
5. If you use an external scheduling system, create identifiers for assets and customize asset type categories to align with the scheduling system.
    1. In an identifier, for Parent Record, select the asset. For ID Value, specify the identifier for the asset. For Source System, specify your EHR system.
    2. In Object Manager, in the Asset Type object, add Category Picklist values that align to Fast Healthcare Interoperability Resources (FHIR) standards. Then confirm that your assets have the correct category value specified.
6. Add asset scheduling to the Intelligent Appointment Management console.
    1. Open a page with the Intelligent Appointment Management component, such as a person account, clinical service request, or task page. Click the Setup icon, and then select **Edit page**.
    2. Click the tab used for appointment scheduling, and then click the Healthcare Appointment Scheduler component.
    3. Select either **Assets** or **Providers and Assets**.

#### See Also

- [Create Shifts in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_create_shifts.htm&type=5&language=en_US)
- [Create Service Resources in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_create_resources.htm&type=5&language=en_US)
- [Configure Identifier Records for External Scheduling](https://help.salesforce.com/s/articleView?id=ind.configure_identifier_records_for_providers_and_patients.htm&release=264.0.0&type=5 "Identifier records map provider, patient, facility, and asset records in Health Cloud to corresponding records in an external scheduling system, such as an electronic health record (EHR) system.")