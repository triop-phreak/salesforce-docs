---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0519124f3bcf6d6006ccecb8c1fe26a071f24ec40ab3b8f2c9172dfeb1896d7
title: Create Service Territories for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_create_service_territory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_service_territory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c260cd2f88c2c305df4883b54e131d2abe506922b1cff13c56e6818951adce28
description: Create service territory records to represent the regions where your organization provides home health services. Define operating hours for each service territory.
products:
  - Health
release: "264"
---
# Create Service Territories for Home Health

Create service territory records to represent the regions where your organization provides home health services. Define operating hours for each service territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d141042e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d141042e63 ">To create a service territory</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d141042e63 ">Create access on Service Territory</td>

          </tr>
        </tbody>
      </table>

Before you begin:

Define operating hours for your regions. Operating hours determine when care resources who are operating in the regions are available for their services. A care resource inherits the service territory's operating hours. Ensure that the operating hours record is configured with the required time slots. Create time slots in the Operating Hours record for each day for the duration when care resources are available for their services.

Verify the Use enhanced scheduling and optimization checkbox is available on your Service Territory page. If you don't see it on the page, go to the Object Manager in Setup, open the Service Territory object, and add the field to the page layout.

1. From the App Launcher, open the Field Service Admin app, and then select **Service Territories**.
2. Click **New**.
3. Enter the territory’s name in the **Name** field.
4. If this territory is a child territory, select the parent territory in the **Parent Territory** field.
5. Select the operating hours for the territory in the **Operating Hours** field.
6. Select **Active** and enter the address for the territory.
7. Select **Use enhanced scheduling and optimization**. If you added this checkbox to your page layout but you don't see it here, save the record and then edit it again to select the checkbox.
8. Save your changes.

#### See Also

- [_Field Service_: Create Service Territories for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_territories.htm&type=5&language=en_US)
- [_Field Service_: Guidelines for Creating Service Territories for Field Service](https://help.salesforce.com/s/articleView?language=en_US&id=sf.fs_territory_guidelines.htm)
- [_Field Service_: Guidelines for Creating Operating Hours for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_oh_considerations.htm&type=5&language=en_US)