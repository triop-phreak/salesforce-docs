---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81f1e6127f33b55e9713750a93074ca4d534bd346aed865597c3579849567fca
title: Enable Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_enable_feature.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_enable_feature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b20cac6d1732c771d67d803473db9549ec33d641965bc2b0ae98723af4b3f1b6
description: Before your users can start using Home Health, you must enable the feature, enable Field Service, and install the Field Service managed package.
products:
  - Health
release: "264"
---
# Enable Home Health

Before your users can start using Home Health, you must enable the feature, enable Field Service, and install the Field Service managed package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d194983e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194983e60 ">To configure and enable features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194983e60 ">Health Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Home Health Settings in the Quick Find box, and then select **Home Health Settings**.
2. Enable the **Home Health** setting. The page shows the guided setup for Home Health. The Home Health app becomes visible in the App Launcher and the Field Service Settings are also enabled.
3. Enter Field Service Settings in the Quick Find box, and then select **Field Service Settings**.
4. Verify the **Field Service** setting is enabled.
5. Install the Field Service managed package.
    
    Follow the steps in [Install the Field Service Managed Package](https://help.salesforce.com/s/articleView?id=service.pfs_install.htm&type=5&language=en_US). Once the package is installed, the App Launcher includes two new apps: Field Service and Field Service Admin. The Field Service Admin app is for administrators.