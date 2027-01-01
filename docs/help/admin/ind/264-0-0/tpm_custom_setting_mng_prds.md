---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f63f4040823a6094e8a77f4f65133a2aa87068de737ddca8c3c2caad2b14b514
title: Set the ClearAllInPromotionManageProducts Custom Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_custom_setting_mng_prds.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_custom_setting_mng_prds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 690cf99dd354be855fe2df7dda3f563b856399b560dfc38db06d969a5e3bed04
description: To use Clear All in the Manage Products page of a promotion, create and enable this custom setting. By default, this setting is disabled.
products:
  - Consumer Goods
release: "264"
---
# Set the ClearAllInPromotionManageProducts Custom Setting

To use Clear All in the Manage Products page of a promotion, create and enable this custom setting. By default, this setting is disabled.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99668e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99668e68 ">To manage, create, edit, and delete custom settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99668e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To create the custom setting, see [Define Custom Settings](https://help.salesforce.com/s/articleView?id=platform.cs_define.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**. Next to System Setting, click **Manage**.
2. Edit the ClearAllInPromotionManageProducts setting and set the value to `true`.
3. Save your changes.
4. From the App Launcher, find and select **SF Data Sync**.
5. Select the System Setting object and click **Sync**.