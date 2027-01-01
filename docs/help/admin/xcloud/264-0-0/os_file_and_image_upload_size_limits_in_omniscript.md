---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e9ae5f1a108b7da61f97369d0c12ac61812985266068fbcb8023bdc23f55202
title: File and Image Upload Size Limits in Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_file_and_image_upload_size_limits_in_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_file_and_image_upload_size_limits_in_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ffd24deb7b299cddac890f4ada3e3a075f9d61118dc7054da33e6d897cd5fad
description: For the managed package runtime, LWC Omniscripts support the File and Image elements. By default, the LWC File element accepts a file size of up to 2GB.
products:
  - Omnistudio
release: "264"
---
# File and Image Upload Size Limits in Omniscript (Managed Package)

For the managed package runtime, LWC Omniscripts support the File and Image elements. By default, the LWC File element accepts a file size of up to 2GB.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d311710e47">
            <p style="margin-bottom:0;">Omniscript Type</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d311710e53">
            <p style="margin-bottom:0;">File Size Limit</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d311710e59">
            <p style="margin-bottom:0;">Configuration</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d311710e65">
            <p style="margin-bottom:0;">Release</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Omniscript Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d311710e47 ">
            <p style="margin-bottom:0;">LWC Omniscript</p>
          </td>

          <td data-label="File Size Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d311710e53 ">
            <p style="margin-bottom:0;">2 GB</p>
          </td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d311710e59 ">
            <p style="margin-bottom:0;">Available by default</p>
          </td>

          <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d311710e65 ">
            <p style="margin-bottom:0;">Available beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Omniscript Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d311710e47 ">
            <p style="margin-bottom:0;">LWC OmniOut (Off-Platform)</p>
          </td>

          <td data-label="File Size Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d311710e53 ">
            <p style="margin-bottom:0;">30 MB</p>
          </td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d311710e59 ">
            <p style="margin-bottom:0;">Available by default</p>
          </td>

          <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d311710e65 ">
            <p style="margin-bottom:0;">Available beginning with Vlocity Insurance and Health and Vlocity CME Summer '20.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Omniscript Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d311710e47 ">
            <p style="margin-bottom:0;">Angular</p>
          </td>

          <td data-label="File Size Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d311710e53 ">
            <p style="margin-bottom:0;">25</p>
          </td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d311710e59 ">
            <p>To enable file uploads up to 25 MB, include the following line at the top of your Omniscript's Visual Force page:</p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>
                <kbd>&lt;apex:includeScript value="/soap/ajax/33.0/connection.js" /&gt;</kbd>
              </code></pre>
          </td>

          <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d311710e65 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Attachments over 5 MB will consume an API call. Omniscript User profiles must have the **API Enabled** permission enabled. For more information, see [Salesforce User Permissions](https://help.salesforce.com/articleView?id=admin_userperms.htm&amp;type=5&language=en_US).