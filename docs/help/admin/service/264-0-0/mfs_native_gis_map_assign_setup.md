---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98e2b15d5b722c1392b2bdee7d925b9e239d46a5b14f48b34f8b728a3129508f
title: Set Up Map Assignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_native_gis_map_assign_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_map_assign_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40f454af6d2993f561c33f40d0ef1d044e4ab0d2c75203483529118589ca6026
description: Configure which GIS maps mobile workers see in the Field Service mobile app. You can either assign a single map to all users, or assign different maps to different users.
products:
  - Field Service
release: "264"
---
# Set Up Map Assignments

Configure which GIS maps mobile workers see in the Field Service mobile app. You can either assign a single map to all users, or assign different maps to different users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> Edition with the Asset Service Lifecycle Management add-on license, or in <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59239e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59239e72 ">To set up map assignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59239e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

To complete this task, you need the ArcGIS map ID, which appears in the Item ID field in the Overview tab within the ArcGIS portal.

1. If you want to assign different maps to different users, add a custom text field to the service resource page layout. Then, for each user, populate the field with the ArcGIS map ID relevant to them. See [Create a Custom Field](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US) and [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).
2. From Setup, find and select **Field Maps Settings**.
3. From the Map Settings tab, click **New Map Assignment**.
4. Enter a name. The developer name is populated for you.
5. To assign the same map to all service resources.
    
    1. Select **Assign map to object.**
    2. Enter the ArcGIS map ID.
    
    ![New Map Assign](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_gis_map_assign.png)
6. To assign different maps to different service resources.
    1. Select **Assign map to record**.
    2. From **Service Resource Field**, select the custom field that contains the ArcGIS map ID.
    3. To assign specific maps to some of your mobile workers, and a default map to all other mobile workers, enter a default map ID.
        
        For example, if you’ve defined 3 different maps, you can assign 2 of these maps to specific users. Then, assign the third map to the remaining users by entering its ID in the Default Map ID field. This field can also be useful as a fallback if you forget to assign a map ID to a service resource.
        
        ![Map to Record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_gis_map_assign1.png)
7. Save your changes.