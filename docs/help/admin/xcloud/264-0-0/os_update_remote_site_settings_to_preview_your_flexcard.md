---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b752f0170aa563350f63e0fb7a6bb77721e5f92fd5b1dd9c0a0b773c72885f11
title: Update Remote Site Settings to Preview Your Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_update_remote_site_settings_to_preview_your_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_update_remote_site_settings_to_preview_your_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 795897e340c8c942e07c29956e516f2be97e0e11cdfa1b7feb1a6ce1b45cc985
description: For the managed package runtime, grant access to your org domains to enable LWC features such as Preview. When spinning a new org or new installation, the Tooling API calls necessary for LWC may fail if the Remote Site Settings page in your org does not include the URLs required. The required URLs are your org's lightning.force.com URL and the vf.force.com URL of the Visualforce page that contains the Flexcard Designer.
products:
  - Omnistudio
release: "264"
---
# Update Remote Site Settings to Preview Your Flexcard (Managed Package)

For the managed package runtime, grant access to your org domains to enable LWC features such as Preview. When spinning a new org or new installation, the Tooling API calls necessary for LWC may fail if the Remote Site Settings page in your org does not include the URLs required. The required URLs are your org's lightning.force.com URL and the vf.force.com URL of the Visualforce page that contains the Flexcard Designer.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note In Winter '24 and later releases, configuring Remote Site Settings for Flexcards isn't necessary, and the warning message about Remote Site Settings no longer appears on the Flexcards tab.

Depending on the package version installed in your org, you can dynamically or manually update the Remote Site Settings. Select the method that applies to you.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274824e53">
              <p style="margin-bottom:0;">Fix Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274824e59">
              <p style="margin-bottom:0;">Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Fix Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d274824e53 ">

            </td>

            <td data-label="Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d274824e59 ">
              <p style="margin-bottom:0;">Any version with Flexcards installed beginning with Summer '20 </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fix Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d274824e53 ">

            </td>

            <td data-label="Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d274824e59 ">
              <p style="margin-bottom:0;">Beginning with Vlocity Health and Insurance Spring '21 </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fix Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d274824e53 ">

            </td>

            <td data-label="Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d274824e59 ">
              <p style="margin-bottom:0;">Any version</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Manually Update Remote Site Settings from a Notification in Flexcards (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_manually_update_remote_site_settings_from_a_notification_in_flexcards.htm&release=264.0.0&type=5)**  
    For the managed package runtime, if you see a notification in Flexcards home tab, grant access to your org domains to enable LWC features such as Preview. When spinning a new org or new installation, the Tooling API calls necessary for LWC may fail if the Remote Site Settings page in your org does not include the URLs required. The required URLs are your org's lightning.force.com URL and the vf.force.com URL of the Visualforce page that contains the Flexcard Designer.
- **[Manually Update Remote Site Settings for Flexcards (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_manually_update_remote_site_settings_for_flexcards.htm&release=264.0.0&type=5)**  
    For the managed package runtime, manually grant access to your org domains to enable LWC features such as Preview. When spinning a new org or new installation, the Tooling API calls necessary for LWC may fail if the Remote Site Setting page in your org does not include the URLs required. The required URLs are your org's lightning.force.com URL and the vf.force.com URL of the Visualforce page that contains the Flexcard Designer.
- **[Dynamically Update Remote Site Settings for Flexcards (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dynamically_update_remote_site_settings_for_flexcards.htm&release=264.0.0&type=5)**  
    For the managed package runtime, dynamically grant access to your org domains to enable LWC features such as Preview. When spinning a new org or new installation, the Tooling API calls necessary for LWC may fail if the Remote Site Settings page in your org does not include the URLs required. The required URLs are your org's lightning.force.com URL and the vf.force.com URL of the Visualforce page that contains the Flexcard Designer.