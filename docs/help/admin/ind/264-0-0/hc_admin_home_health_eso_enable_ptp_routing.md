---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69747b060a0c3549de21ee0f493a0d760d6ecf2a1ec382232290f0ff6602f819
title: Enable Point-to-Point Routing for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_eso_enable_ptp_routing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_eso_enable_ptp_routing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be1f98f1089c64d8ee52c2c9bab5d87df41c9e2501eec40117682942bf464ecb
description: Home Health uses Enhanced Scheduling and Optimization to execute point-to-point routing and optimize field resource utilization. You must enable point-to-point routing in your org first before this optimization can happen.
products:
  - Health
release: "264"
---
# Enable Point-to-Point Routing for Home Health

Home Health uses Enhanced Scheduling and Optimization to execute point-to-point routing and optimize field resource utilization. You must enable point-to-point routing in your org first before this optimization can happen.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d227948e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d227948e63 ">To update Field Service settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d227948e63 ">Field Service Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, open the Field Service Admin app, and then select **Field Service Settings**.
2. Click **Scheduling** and click **Routing**.
3. Verify **Enable Point-to-Point Predictive Routing**is selected. If it isn't, select it and save your settings.