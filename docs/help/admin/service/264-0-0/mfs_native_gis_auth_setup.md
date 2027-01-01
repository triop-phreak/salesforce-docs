---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18f2077582d25965dba4bc41271d487e9defd3248ba87c44c0585c8f46299d9b
title: Set Up Authentication in Salesforce for Native GIS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_native_gis_auth_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_auth_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc1f35fee8803520a1b61a391503a9aeaa540018a1874487d6d263c6f2be5692
description: Create authentication methods to authenticate mobile workers, and to authenticate the connector when syncing records with ArcGIS. You can either have a single authentication method for both your mobile workers and the connector, or you can define different authentication methods for each.
products:
  - Field Service
release: "264"
---
# Set Up Authentication in Salesforce for Native GIS

Create authentication methods to authenticate mobile workers, and to authenticate the connector when syncing records with ArcGIS. You can either have a single authentication method for both your mobile workers and the connector, or you can define different authentication methods for each.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> Edition with the Asset Service Lifecycle Management add-on license, or in <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55661e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55661e72 ">To set up authentication:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55661e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, find and select **Field Maps Settings**.
2. From the Authentication tab, click **New Authentication**.
3. Enter the authentication details.
    
    1. Enter a unique name.
    2. Select the **Authentication Method**. The method should be the same as what you defined in ArcGIS.
    3. For Client ID and Client Secret, use the ArcGIS developer credentials that you created. See [Set Up ArcGIS for Native GIS](https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_create_arcgis_webmap.htm&release=264.0.0&type=5 "To use maps in the Field Service mobile app, first assign licenses. Then, create feature layers in the ArcGIS portal. Finally, assign them to maps, and define the authentication to use to access the map.").
    4. For the Base URL, enter the ArcGIS portal’s domain.
    5. Save your changes.
    
    ![New Authentication](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_gis_new_authen.png)
4. For the authentication method that you defined for mobile workers, assign their profile to the authentication record. If you created an authentication method for the connector, you don’t need to assign it to a profile.
    1. From the Actions dropdown, select **Assign to Profile**.
    2. Find and select the mobile workers’ profile, and move it to Selected Profiles.
    3. Save your changes.