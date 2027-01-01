---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47052a0b6628eea54c78894ad601f45e1065bee137521a7b62877f12122e0506
title: Access Data Cloud One from a Companion Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_one_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b9dffd2ee131197021751fc51394db799ea865df3155e59a1b06060915c2df4
description: The Data Cloud One app is available in place of the Data 360 app on companion orgs. Use it to access Data 360 features such as profile explorer.
products:
  - Data 360
release: "264"
---
# Access Data Cloud One from a Companion Org

The Data Cloud One app is available in place of the Data 360 app on companion orgs. Use it to access Data 360 features such as profile explorer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150418e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150418e34 ">To access Data Cloud One</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150418e34 ">Data Cloud One User permission set</td>

          </tr>
        </tbody>
      </table>

1. On a companion org, search for Data Cloud One in the app picker.
2. Select **Data Cloud One**.

Not all Data 360 features are available in companion orgs.

- **[Data 360 Features on Companion Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_org_data_cloud_features.htm&release=264.0.0&type=5)**  
    Use the Data Cloud One app on a companion org to access Data 360 features shared from a Data 360 home org. Full Access means that users with the appropriate permission set can create, update, and delete configurations for the feature on the org they’re logged into.
- **[Data 360 Connection Details on Companion Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_org_connection_details.htm&release=264.0.0&type=5)**  
    In a companion org, you can identify your home org, check what data spaces are shared with your org, and check the health of your companion org's connection in Setup. Use the Connected Org name and Instance details to identify the Data 360 your org is connected to and the geographical region it's housed at.
- **[Grant Data Cloud One Access to Users](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions_data_cloud_one.htm&release=264.0.0&type=5)**  
    Users in companion orgs must be assigned the Data Cloud One User permission set to access Data Cloud One in their org. To view data in shared data spaces, users must be assigned permission sets that have the data spaces they need associated with them.