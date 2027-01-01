---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0b5aed8d581a2f421e3c24eb9f669e55a752e582a06a2ed27d179f79439075f
title: Bluetooth Thermal Printer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_sync_setting_bluetooth_thermal_printing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_sync_setting_bluetooth_thermal_printing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9aa6e01fd6faed18ea3ef2ef4720c5bece7521ed763e5c43f4f75f2dbd024d1
description: Configure print layout and print documents from your Consumer Goods Cloud mobile app through Bluetooth thermal printers.
products:
  - Consumer Goods
release: "264"
---
# Bluetooth Thermal Printer

Configure print layout and print documents from your Consumer Goods Cloud mobile app through Bluetooth thermal printers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9736e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e68 ">To configure sync settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9736e68 ">CGCloud Mobile Sync Admin</td>

          </tr>
        </tbody>
      </table>

The Bluetooth Thermal Printer setting is disabled for all users by default. You can configure this setting for a pilot or specific set of users using the Specific users option.

1. From the App Launcher, find and select **Sync Configuration**.
2. In Sync Configuration, click **Sync Settings**.
3. In the User Settings section of the Sync Settings page, select the **Bluetooth Thermal Printer** checkbox. This setting is enabled for all users by default.
4. To apply this setting for a pilot or a specific set of users, in the Enable for User list, select **Specific users**.
5. In Specify a User, use the lookup search to identify and select a user. Then, click **Add**.
6. Save your changes.