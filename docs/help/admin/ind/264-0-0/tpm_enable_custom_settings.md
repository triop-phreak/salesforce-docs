---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b195ee72a7f675d71c3ad0f32cb85aca523d4efaaf039592b3aaa6f92dcde0d
title: Configure Distribution Behaviors for Editable Calculated or Editable KPIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_enable_custom_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_enable_custom_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4358eefe3d229975fa41d850b0b7cba5d00d831c55d94158e5c961136854878e
description: To apply your custom setting changes, you must sync the data and update the KPI set configuration.
products:
  - Consumer Goods
release: "264"
---
# Configure Distribution Behaviors for Editable Calculated or Editable KPIs

To apply your custom setting changes, you must sync the data and update the KPI set configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Click **Manage** next to System Setting.
3. Edit the **Fix\_EditableCalculatedDistribution** or **Fix\_DistributionMetricZeroNullBehavior** field and set the value to true.
4. Save your changes.
5. From the App Launcher, find and select **SF Data Sync**.
6. Select the System Setting object and click **Sync**.
7. From the App Launcher, go to **All Items** **Batch Run Status**. You can monitor the status from the Batch Run Status tab.
8. From the App Launcher, find and select **KPI Sets**.
9. Click a KPI set to open the KPI Set details screen, then click **Update Configuration** to update the KPI set.