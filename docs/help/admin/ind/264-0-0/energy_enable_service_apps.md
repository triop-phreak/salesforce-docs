---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba314500516c4dc5f626850497d82a5f0df5ed74545dc7ae1ed53e09f1e73308
title: Enable Sales and Service Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_enable_service_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_enable_service_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17265d264dd698abd769fcaddf860676744380e605b03bcdd9c11fdbec31ba11
description: To access the standard sales and service functionalities in Energy and Utilities Cloud, enable the Energy and Utilities Service Apps and Sales for Energy and Utilities settings. These settings grant access to applications such as the Agent Console, the Self-Service Portal, and standard sales features.
products:
  - Energy and Utilities
release: "264"
---
# Enable Sales and Service Apps

To access the standard sales and service functionalities in Energy and Utilities Cloud, enable the Energy and Utilities Service Apps and Sales for Energy and Utilities settings. These settings grant access to applications such as the Agent Console, the Self-Service Portal, and standard sales features.

### Required Editions

Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26261e76">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26261e76 ">To enable Energy and
              Utilities
              Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26261e76 ">Energy and Utilities Cloud Features</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that your org uses Standard Omnistudio Content and Runtime, which Energy and Utilities Cloud standard apps require. See [Communications, Media, and Energy (CME) Support for Omnistudio Standard Runtime](https://help.salesforce.com/s/articleView?id=ind.cme_support_for_omnistudio_standard_runtime.htm&type=5&language=en_US).

If your org already has the managed package version of Energy and Utilities apps, enabling Sales and Service Apps doesn't remove those apps. Standard apps don't use data stored in the managed package's custom objects. To use standard apps, migrate your data, processes, and UI components to the enhanced data model. After you enable the apps, assign permission sets to give your users access.

1. From Setup, in the Quick Find box, enter Energy and Utilities Settings, and select it.
2. Turn on **Energy and Utilities Service Apps**.
3. Turn on **Sales for Energy and Utilities**.