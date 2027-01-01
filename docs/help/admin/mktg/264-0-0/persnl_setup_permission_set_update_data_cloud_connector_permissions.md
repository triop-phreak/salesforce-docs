---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9108b1559b76516e1b96976f009b9fa365be1b36e6f1b54bdfeb0a90784f608e
title: Update the Data 360 Connector Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_permission_set_update_data_cloud_connector_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_permission_set_update_data_cloud_connector_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44ec6fb7bc837aa2958e5e10fcf4fb29070ddc973e21904fee2eba4cef7f8067
description: Configure the Data 360 permission set with the appropriate Salesforce Personalization access and permissions.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Update the Data 360 Connector Permissions

Configure the Data 360 permission set with the appropriate Salesforce Personalization access and permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26583e36">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26583e36 ">To update permission sets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26583e36 ">Manage Profiles and Permission Sets</td>
          </tr>
        </tbody>
      </table>

1. In Setup, search for and select **Permission Sets**.
2. Select **Data Cloud Salesforce Connector**.
3. Grant access to the Personalization platform.
    1. Under System, select **System Permissions**.
    2. Enable **Access Personalization Platform**.
4. Save your changes.
5. On the Permission Set Overview page, under Apps, click **Object Settings**.
6. Grant Read and View All Records permissions for these Data 360 objects.
    - Data Graph Definitions
    - Data Model Objects
    - Data Spaces
7. Grant Read and View All Records permissions for these Personalization objects.
    - Personalization Points
    - Personalization Content Schemas
    - Personalization Recommenders

#### See Also

- [_Salesforce Help:_ Enable Object Permissions in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_objects_and_fields.htm&language=en_US)