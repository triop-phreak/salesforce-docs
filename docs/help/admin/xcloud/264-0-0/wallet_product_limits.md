---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c89ab06f75c6a8ec794be0849754eaada9e6f5165e008641960cb3f2d1048d94
title: Track Product Limits Utilization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_product_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_product_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c1f60d81c356ed82b89a13ce2b87c2c4e2f447ea2b25e25bcabecc4b58edfd0
description: Track your product limits in Digital Wallet to stay on top of your usage and proactively plan for your organization's capacity needs. Product Limits provides a single view of your purchased allowances and utilization, helping you manage overall product limits consumption.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Track Product Limits Utilization

Track your product limits in Digital Wallet to stay on top of your usage and proactively plan for your organization's capacity needs. Product Limits provides a single view of your purchased allowances and utilization, helping you manage overall product limits consumption.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: Sandboxes</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3409e73">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3409e73 ">To access Digital Wallet Product Limits:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3409e73 ">View Product Limits </td>

        </tr>
      </tbody>
    </table>

Users with the System Administrator profile have the “View Product Limits” permission by default. For information about the permissions required for other Digital Wallet features, see [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.").

A product limit represents a restricted resource that your organization uses on a periodic basis. Contact your Account Executive to increase these limits.

Conveniently, you don’t have to monitor this information manually. Instead, you can build a flow that automatically notifies specific users when your product limit usage reaches set thresholds, such as 80% or 100%. This way, your team stays informed and can smoothly manage capacity without unexpected overutilization. See [Manage Product Limits Threshold Alerts and Notifications](https://help.salesforce.com/s/articleView?id=xcloud.wallet_product_limits_alerts_manage.htm&release=264.0.0&type=5 "Create a scheduled flow to create alerts and notify specific users when Product Limits utilization crosses specified thresholds.").

Product Limits shows a snapshot in time. The “Last Processed” timestamp is when the page was loaded. To access your product limits, from the App Launcher find and select Digital Wallet, then select Product Limits.

![Product Limits with Platform Data Storage and Platform File Storage metrics: allowance, usage, utilization rate, refresh frequency.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-limits.png)

Product Limits shows near real-time utilization information for these products.

   
| Product Limit | Unit | Description | Data Update Frequency |
| --- | --- | --- | --- |
| Platform Data Storage | GB | Maximum data storage capacity for your org. | Near real-time |
| Platform File Storage | GB | Maximum file storage capacity for your org. | Near real-time |

See Salesforce Help: [Data and Storage Resources](https://help.salesforce.com/s/articleView?id=xcloud.admin_monitorresources.htm&language=en_US&type=5) for more information about Platform Data Storage and Platform File Storage limits.

## Product Limits Details

Allowance

The total capacity available for this product limit during the specified timeframe, usually the length of your contract. If you purchase an add-on that increases your limit, the new allowance is reflected here. If you have multiple contracts affecting the same resource, the data reflects your combined allowance.

Amount Used

The current usage of this product limit. This value represents a point-in-time snapshot. For example, the existing Platform Data Storage and Platform File Storage limits are updated in near real-time.

Utilization Rate

The percentage of your allowance currently in use, calculated as (Amount Used / Allowance) × 100%. This value helps you quickly identify limits that are approaching capacity. This value is truncated to one decimal place and isn’t rounded up.

Refresh Frequency

How often the product limit allowance resets. For example, “Once” means that the product limit is in effect for the entire length of the contract.

#### See Also

- [Manage Product Limits Threshold Alerts and Notifications](https://help.salesforce.com/s/articleView?id=xcloud.wallet_product_limits_alerts_manage.htm&release=264.0.0&type=5 "Create a scheduled flow to create alerts and notify specific users when Product Limits utilization crosses specified thresholds.")