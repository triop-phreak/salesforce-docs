---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 691de5da2c5e064312265455c03c7bd664cc1554c6f543bedd75d1c2957e8321
title: Set Up User and Asset Service Resources in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_configure_schedulerset_up_user_and_asset_resources_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_configure_schedulerset_up_user_and_asset_resources_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ade9a70ed4ab3df96dfcc3b872fad279d625b1372ffe9a00b8cf6aaf0fef2924
description: Create service resources to represent the users who assist with an appointment and the assets that are used in the appointment. For vehicle service and test drive appointments, create service resources of type Technician and relate them to a dealer’s service territory. Assign skills to them that match the different types of services provided by the dealer. For test drive appointments, also create service resources of type Asset to represent the vehicles used in test drives and relate them to a dealer’s service territory.
products:
  - Automotive
release: "264"
---
# Set Up User and Asset Service Resources in Automotive Cloud

Create service resources to represent the users who assist with an appointment and the assets that are used in the appointment. For vehicle service and test drive appointments, create service resources of type Technician and relate them to a dealer’s service territory. Assign skills to them that match the different types of services provided by the dealer. For test drive appointments, also create service resources of type Asset to represent the vehicles used in test drives and relate them to a dealer’s service territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101096e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101096e63 ">To create a service resource:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101096e63 ">Create access on Service Resource</td>

          </tr>
        </tbody>
      </table>

Make sure that your Salesforce admin enabled multi-resource scheduling so that you can create Asset-type service resources.

1. To create a service resource that represents a user who attends an appointment, follow these steps:
    1. In the Salesforce Scheduler Setup app, on the Service Resources tab, and click **New**.
    2. Enter a name.
    3. For Resource Type, select **User**.
        
        Make sure that you assigned the **Let a user be included in appointments in Salesforce Scheduler** permission to this user.
    4. Select **Active**.
    5. Click **Save**.
2. To create a service resource representing a vehicle in a test drive appointment, follow these steps:
    1. In the Salesforce Scheduler Setup app, on the Service Resources tab, and click **New**.
    2. Enter a name.
    3. For Resource Type, select **Asset**.
        
        Make sure that you created a vehicle record and linked it with this asset.
    4. Select **Active**.
    5. Click **Save**.