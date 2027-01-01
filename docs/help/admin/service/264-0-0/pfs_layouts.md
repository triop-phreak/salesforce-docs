---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75d5e4be98ec507b20769409a88a839ac54b4922750d204ed177ca7693260cd6
title: Assign Field Service Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e441c43c4f4abd68f90daf4fd24c29a89bdd55b610328dd7121a19a9557a3a3c
description: The Field Service managed package provides standard object page layouts that include field service Visualforce components and Chatter actions. Assign these page layouts to the System Administrator and Standard User profiles.
products:
  - Field Service
release: "264"
---
# Assign Field Service Page Layouts

The Field Service managed package provides standard object page layouts that include field service Visualforce components and Chatter actions. Assign these page layouts to the System Administrator and Standard User profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121011e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121011e72 ">To customize the Field Service managed package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121011e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121011e72 ">To assign page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121011e72 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If you created your own field service profiles, perform the following steps on those profiles instead of the standard profiles.

1. From Setup, enter Profiles in the Quick Find box, then click **Profiles**.
2. Click **System Administrator**.
3. In the Page Layouts section, find the Operating Hours object and click **View Assignment**.
4. Select all profiles and assign the **FSL Operating Hours Layout**.
5. Click **Save**.
6. Repeat the previous steps for the following objects.
    
    - Service Appointment: Assign the **FSL Service Appointment Layout**
    - Service Resource: Assign the **FSL Service Resource Layout**
    - Work Order: Assign the **FSL Work Order Layout**
    - Work Order Line Item: Assign the **FSL Work Order Line Item Layout**
    - Work Type: Assign the **FSL Work Type Layout**
7. Save your changes.
8. Repeat the previous steps for the Standard User profile.