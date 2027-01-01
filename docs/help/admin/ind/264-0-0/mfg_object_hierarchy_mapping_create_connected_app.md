---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a51242e85c9966c9a58844f35265fe3b7a16d0f5946addcdf334a8cf73a2010a
title: Create a Connected App for Object Hierarchy Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_object_hierarchy_mapping_create_connected_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_object_hierarchy_mapping_create_connected_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef4a34ccde26a7293266d3f097c86ebe0b313f220a46b54ac6ce2bf43a872aaa
description: Create a connected app after you install the Object Hierarchy Mapping package.
products:
  - Manufacturing
release: "264"
---
# Create a Connected App for Object Hierarchy Mapping

Create a connected app after you install the Object Hierarchy Mapping package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20845e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20845e66 ">To create a connected app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20845e66 ">
              <p>Customize Application AND either </p>
              <p style="margin-bottom:0;">Modify All Data OR Manage Connected
                Apps</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

1. From Setup, enter External Client Apps in the Quick Find box, then select **Settings** in the External Client App section.
2. Click **New Connected App**.
3. Create a connected app.
    
    1. For Connected App Name, enter ApexMDAPIApp.
    2. For API Name, press Tab to populate the name.
    3. For Contact Email, enter your email address.
    4. For Description, enter Connected App for Object Hierarchy Mapping.
    5. Select **Enable OAuth Settings**.
    6. For Callback URL, enter https://login.salesforce.com as a placeholder for now.
        
        We’ll change this later.
    7. For Selected OAuth Scopes, select and add **Full access (full)** AND **Perform requests at any time (refresh\_token, offline\_access)**.
    
    ![Create connected app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/object_hierarchy_create_app.png)
4. Click **Save** and **Continue**.
5. Click **Manage Consumer Details**.
    
    ![Manage consumer details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/object_hierarchy_mapping_consumer_details.png)
6. Enter the verification code sent to your registered email address and click **Verify**.
7. Make a note of the Consumer Key and Consumer Secret. These details are used to update the authentication provider for the connected app.

#### See Also

- [Create Connected App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create.htm&type=5&language=en_US)