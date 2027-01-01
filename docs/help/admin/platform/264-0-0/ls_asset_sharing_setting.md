---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db5f09244bb36bec4f73dc2c90b44f99a1ac3201abee81c94b596c515eafa7ac
title: Update the Default Asset Sharing Setting (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_asset_sharing_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_asset_sharing_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd29760fb18b6fd267f8c8085e554934c832fc7e969ed8b9cb21b08f6afcd637
description: The default sharing setting for assets is Controlled by Parent, which requires a parent account and/or contact to be defined for an asset. However, assets do not always require parent accounts. To remove this restriction, change the default sharing setting.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Update the Default Asset Sharing Setting (Optional)

The default sharing setting for assets is Controlled by Parent, which requires a parent account and/or contact to be defined for an asset. However, assets do not always require parent accounts. To remove this restriction, change the default sharing setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Salesforce Scheduler is available for an extra cost in Lightning Experience.</p>
              <p style="margin-bottom:0;">Asset Scheduling is available for an extra cost in Lightning Experience.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Sharing Settings, then select **Sharing Settings**.
2. Under Organization-Wide Defaults, click **Edit**.
3. For Asset, change Default Internal Access from **Controlled by Parent** to **Public Read Only**, **Public Read/Write**, or **Private**, depending on your requirements.
4. Save your changes.