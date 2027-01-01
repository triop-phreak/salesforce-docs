---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0048e9a237ac5040704c49a464debaa8e0e06ca92b1043b4369d7ce4391a5caa
title: Enable Async Caching on the Vlocity Card Framework (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_enable_async_caching_on_the_vlocity_card_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_enable_async_caching_on_the_vlocity_card_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90a05f6a5a9196f497ab31ec0a8f9583744397fe0901db70660ed87edbe6c9cd
description: For the managed package runtime, use the Future Method to enable card caching to run in sync with the Vlocity Card Framework. Future method calls are async calls made by an Apex class.
products:
  - Omnistudio
release: "264"
---
# Enable Async Caching on the Vlocity Card Framework (Managed Package)

For the managed package runtime, use the Future Method to enable card caching to run in sync with the Vlocity Card Framework. Future method calls are async calls made by an Apex class.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

See [Future Methods](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_invoking_future_methods.htm).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137844e53">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d137844e53 ">
              <p style="margin-bottom:0;">Available beginning with Vlocity CME Spring '20.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In your org, go to Setup > Custom Settings, and click **Manage** next to **Card Framework Configuration**.
2. Click **Edit**.
3. Check the **Enable Future Method** checkbox.
4. Click **Save**.