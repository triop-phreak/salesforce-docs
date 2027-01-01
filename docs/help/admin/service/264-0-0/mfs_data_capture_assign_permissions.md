---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a425e5b1394f3c696080685922842f1ed15d8fa41c4bce0805e7d865c3a8229e
title: Assign Data Capture Permissions to Mobile Workers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_data_capture_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4238323a342d9d958592fd8809fc15f17ba0330ecd82729d45889dd836833bd5
description: Give mobile workers access to Data Capture flows in the Field Service mobile app.
products:
  - Field Service
release: "264"
---
# Assign Data Capture Permissions to Mobile Workers

Give mobile workers access to Data Capture flows in the Field Service mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise, Unlimited, and Developer Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d126144e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126144e59 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126144e59 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_important.png)

Important Your mobile workers need the Lightning SDK for Field Service Mobile permission to access the mobile app. See [Move to Lightning Data Service for Field Service Mobile](https://help.salesforce.com/s/articleView?id=service.mfs_lightning_data_service.htm&type=5&language=en_US).

Mobile workers are assigned to a mobile worker permission set. To use Data Capture functionality, create an additional permission set to add specific Data Capture permissions.

1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
2. Create a permission set without assigning a license.
3. Allow mobile workers to prime subflows for offline work.
    1. From System, select **System Permissions**.
    2. Under System, select **View Setup and Configuration**.
    3. Save your changes.
4. Allow mobile workers to run flows.
    1. From Apps, select **App Permissions**.
    2. Find and select the **Run Flows** permission.
    3. Save your changes.
5. Allow mobile workers to use forms.
    1. From Apps, select **Object Settings**.
    2. Open the **Forms** object.
    3. Click **Edit**.
    4. From Object Permissions, select **Read** and **Edit**.
    5. From Field Permissions, select **Read Access** for Created By, Created Date, Last Modified By, Last Modified Date, Parent Record Type, and Process Type.
    6. From Field Permissions, select **Read Access** and **Edit Access** for Action Definition, Name, Parent Record, and Status.
    7. Save your changes.
6. Click **Manage Assignments** and assign the permission set to your mobile workers.