---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31bd43700409c83dbf9a93c385d3b6d7173c55242d1342a3f3db93f200e65aa6
title: Manually Update Remote Site Settings from a Notification in Flexcards (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_manually_update_remote_site_settings_from_a_notification_in_flexcards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_manually_update_remote_site_settings_from_a_notification_in_flexcards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 492c3af4481b8a9811c3c9e3b7b92c446d7295b1dbde0aa5890d6e44c7c359fb
description: For the managed package runtime, if you see a notification in Flexcards home tab, grant access to your org domains to enable LWC features such as Preview. When spinning a new org or new installation, the Tooling API calls necessary for LWC may fail if the Remote Site Settings page in your org does not include the URLs required. The required URLs are your org's lightning.force.com URL and the vf.force.com URL of the Visualforce page that contains the Flexcard Designer.
products:
  - Omnistudio
release: "264"
---
# Manually Update Remote Site Settings from a Notification in Flexcards (Managed Package)

For the managed package runtime, if you see a notification in Flexcards home tab, grant access to your org domains to enable LWC features such as Preview. When spinning a new org or new installation, the Tooling API calls necessary for LWC may fail if the Remote Site Settings page in your org does not include the URLs required. The required URLs are your org's lightning.force.com URL and the vf.force.com URL of the Visualforce page that contains the Flexcard Designer.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note In Winter '24 and later releases, configuring Remote Site Settings for Flexcards isn't necessary, and the warning message about Remote Site Settings no longer appears on the Flexcards tab.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166323e49">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d166323e49 ">
              <p style="margin-bottom:0;">Beginning Vlocity Health and Insurance Spring '21.</p>
            </td>

          </tr>
        </tbody>
      </table>

If you see a **Warnings** button in your Omnistudio Flexcards home tab, add missing URLs to your Remote Site Settings.

![FlexCards Warnings button for missing Remote Site Settings URLs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/omnistudio_flexcards_warnings_remote_site_settings_fix.png)

![FlexCards Warnings window for missing Remote Site Settings URLs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/omnistudio_flexcards_warnings_remote_site_settings_fix_popup.png)

1. Click the **Warnings** button in the Omnistudio Flexcards home tab and copy the `vf.force.com` URL.
2. In a new browser tab, go to Setup > Security > Remote Site Settings.
3. Click **New Remote Site**.
4. Enter a **Remote Site Name** without spaces for the vf.force.com domain. For example, enter LWC\_VF.
5. Enter your copied vf.force.com URL in **Remote Site URL**. For example, enter https://MyDomainName--c.vf.force.com.
6. Confirm that the **Active** checkbox is enabled.
7. Click **Save**.
8. In your original browser tab, copy the `lightning.force.com` URL from the Warnings popup on the Omnistudio Flexcards home tab.
9. Go to Setup > Security > Remote Site Settings and click **New Remote Site**.
10. Enter a **Remote Site Name** without spaces for the lightning.force.com domain. For example, enter LWC\_LF.
11. Enter the copied lightning.force.com URL. For example, enter https://MyDomainName.lightning.force.com.
12. Repeat steps 6 and 7.