---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6d167be7e07f5f46fd3aba04f2a7db9f8ba68860f432e60e815505f05b1b7c6
title: Integrate LWC With CG Cloud Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_sync_setting_integrate_lwc_with_cgcloud_offline_mobile_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_sync_setting_integrate_lwc_with_cgcloud_offline_mobile_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bb6df82cd49b1a6880b7d8e3604cfdeb30078909922cd5dc18e828091296258
description: Enable Lightning web component features to display in the CG Cloud offline mobile app in integrated mode.
products:
  - Consumer Goods
release: "264"
---
# Integrate LWC With CG Cloud Offline Mobile App

Enable Lightning web component features to display in the CG Cloud offline mobile app in integrated mode.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8138e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8138e68 ">To configure sync settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8138e68 ">CGCloud Mobile Sync Admin</td>

          </tr>
        </tbody>
      </table>

Show the features built with Lightning web components (LWCs) in the Consumer Goods Cloud mobile app in integrated mode, such as the Quick Action card on Your Day. The integrated LWC-based features function only when the CG Cloud mobile app is online.

The Integrate LWC with CG offline mobile app setting is disabled for all users by default. You can configure this setting for a pilot or specific set of users using the Specific users option.

1. From the App Launcher, find and select **Sync Configuration**.
2. In Sync Configuration, click **Sync Settings**.
3. In the User Settings section of the Sync Settings page, select the **Integrate LWC with CG offline mobile app** checkbox. This setting is enabled for all users by default.
4. To apply this setting for a pilot or a specific set of users, in the Enable for User list, select **Specific users**.
5. In Specify a User, use the lookup search to identify and select a user. Then, click **Add**.
6. Save your changes.