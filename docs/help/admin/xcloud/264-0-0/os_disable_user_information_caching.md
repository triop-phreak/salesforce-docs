---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffdaace921de5c0468d5761a3e38581bccd91af5498ee94edf76f05f61bc78fd
title: Disable User Information Caching (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_disable_user_information_caching.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_disable_user_information_caching.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6300e05e76f17fde75b00eeb7fb74e1374111a3d05cfd399fbd2983e9656f239
description: For the managed package runtime, disable user information caching in the session cache. The Vlocity Cards Framework keeps stored user profile data on the VlocityMetadata partition of the Platform Cache. The Cards.UserTrigger caches the user after user information updates, and removes the cached user after the user is disabled or deleted.
products:
  - Omnistudio
release: "264"
---
# Disable User Information Caching (Managed Package)

For the managed package runtime, disable user information caching in the session cache. The Vlocity Cards Framework keeps stored user profile data on the **VlocityMetadata** partition of the Platform Cache. The `Cards.UserTrigger` caches the user after user information updates, and removes the cached user after the user is disabled or deleted.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126160e52">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d126160e52 ">
              <p style="margin-bottom:0;">Available beginning with Vlocity Insurance and Health Winter '20 Minor Release 107.1.0.2.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In your org, go to Setup > Custom Settings, and click **manage** next to **TriggerSetup**.
2. Click **Edit** next to **Cards.UserTrigger**.
3. Uncheck the **Trigger On** checkbox.