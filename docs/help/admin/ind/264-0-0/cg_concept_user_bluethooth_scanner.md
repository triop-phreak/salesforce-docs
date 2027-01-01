---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf95fbed123c46aa7cfb9fd5a42a3e1ed591fd00fb3b18903d414697ee9e2b6d
title: Connect External Bluetooth Devices to the Consumer Goods Cloud Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_user_bluethooth_scanner.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_bluethooth_scanner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cb36aa31e1022d996f222e510bc09073f789d6488153b9681c06479f2ed5f2e
description: Use an external device such as a Bluetooth scanner or keyboard with the Consumer Goods Cloud offline mobile app to manage orders, identify assets, and more.
products:
  - Consumer Goods
release: "264"
---
# Connect External Bluetooth Devices to the Consumer Goods Cloud Offline Mobile App

Use an external device such as a Bluetooth scanner or keyboard with the Consumer Goods Cloud offline mobile app to manage orders, identify assets, and more.

### Required Editions

- If you are upgrading the Consumer Goods Cloud Managed package to Winter ’25 or onwards, make sure that you complete these steps before connecting external devices:
    - Upload the static resource files, see [Upload Static Resource Files](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_static_resources_upgrade_252.htm&type=5&language=en_US).
    - To update the picklist repository and view the latest picklist values on your mobile device, run the PicklistAttributesMappingBatch and PicklistAttributesCleanupBatch batch. See [Schedule an Apex Batch Process](https://help.salesforce.com/s/articleView?id=ind.cg_task_schedule_server_processes.htm&type=5&language=en_US).
- Scan and connect to the Bluetooth scanner or keyboard device from the General or System settings on your mobile device.
- To use the Bluetooth laser Scanner on the Consumer Goods Cloud offline mobile app, you need:
    - A compliant virtual keyboard
    - An operating system-compliant chipset for Bluetooth connectivity
    - A configurable prefix
    - A configurable postfix

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16201e97">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16201e97 ">To connect to an external device:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16201e97 ">
              <p>CGCloud Supervisor</p>
              <p>OR </p>
              <p>CGCloud Retail Supervisor User AND CGCloud Retail User
              </p>
              <p>OR</p>
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail
                User</p>
            </td>

          </tr>
        </tbody>
      </table>

The Zebra CS6080 Bluetooth scanner has been tested and verified for use with the Consumer Goods Cloud offline mobile app.

**Considerations**

Considerations to keep in mind while using external devices:

- At a time, you can use only a single external device such as a keyboard or scanner.
- Your Bluetooth device selection is stored in the device. After reinstallation of the offline app, the Bluetooth device selection reverts to the default value.
- If an input field is active in the Consumer Goods Cloud offline mobile app and a Bluetooth keyboard and barcode scanner are connected, the app will populate the input field with the scanned code when a sales rep scans a barcode.
- To avoid seamless and uninterrupted behavior, set the same language for your mobile device, offline app, and external Bluetooth keyboard language.
- For support and configuration-related queries about your keyboard or scanner, contact the vendor of the Bluetooth device.
- For limitations on Bluetooth keyboard capabilities, see [General Limits](https://help.salesforce.com/s/articleView?id=ind.cg_concept_retail_general_limit.htm&type=5&language=en_US).
- When using an iOS device, if you want to switch from using a Bluetooth keyboard to the soft or in-app virtual keyboard, disconnect the Bluetooth keyboard from the Bluetooth settings on your mobile device. For Android devices, you can use both the soft keyboard and Bluetooth keyboard simultaneously. You can switch from a soft keyboard to a Bluetooth keyboard or vice versa.
- When using a Bluetooth keyboard on Android devices, the soft keyboard may collapse while entering text into input fields.

## Select a Bluetooth Scanner

By default, the Bluetooth device is set as Scanner in My settings. You can switch the selection from the Bluetooth keyboard to the Bluetooth scanner.

1. On the  Consumer Goods Cloud offline mobile app, tap **My Settings**.
2. In the External Device Settings section, select **Bluetooth Device** as Scanner. Alternatively, you can set the Bluetooth Device field as Scanner in the User Settings object on the Consumer Goods Cloud desktop app and sync the offline mobile app.

## Select a Bluetooth Keyboard

On the Consumer Goods Cloud offline mobile app, you can use a Bluetooth keyboard to enter single or multiline text (such as notes) during orders and other retail execution activities.

1. On the  Consumer Goods Cloud offline mobile app, tap **My Settings**.
2. In the External Device Settings section, select **Bluetooth Device** as Keyboard. Alternatively, you can set the Bluetooth Device field as Keyboard in the User Settings object on the Consumer Goods Cloud desktop app and sync the offline mobile app.

#### See Also

- [_Salesforce Help_: Supported Barcodes](https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_supported_barcodes.htm&type=5&language=en_US)
- [Salesforce Help: Bluetooth Peripheral Manager](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_peripheralmanager.htm&type=5&language=en_US)