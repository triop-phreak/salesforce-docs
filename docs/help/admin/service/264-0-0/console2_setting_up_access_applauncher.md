---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2096c68f21c412d3b5dad1b753feb128194676ad12002817fa0605d6e910e755
title: Hide a Salesforce Classic Console from the App Launcher in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console2_setting_up_access_applauncher.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console2_setting_up_access_applauncher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e25502d5ad61f55b45ae85230e26a80e9bf88ebab475bc0ea7064183d6d47abd
description: By default, Salesforce Classic consoles appear in the App Launcher in Lightning Experience. This visibility lets your console users access all your consoles apps, ones created in Salesforce Classic and ones created in Lightning Experience, without having to switch UIs. You can change this behavior if you want to limit access to your Salesforce Classic consoles.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Hide a Salesforce Classic Console from the App Launcher in Lightning Experience

By default, Salesforce Classic consoles appear in the App Launcher in Lightning Experience. This visibility lets your console users access all your consoles apps, ones created in Salesforce Classic and ones created in Lightning Experience, without having to switch UIs. You can change this behavior if you want to limit access to your Salesforce Classic consoles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8873e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8873e41 ">To view apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8873e41 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8873e41 ">To manage apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8873e41 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Service Cloud User OR Sales
                Console</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter App Menu in the Quick Find box, then select **App Menu**.
2. From the list of available apps, click **Visible in App Launcher** or **Hidden in App Launcher** to show or hide individual apps from the App Launcher in Lightning Experience for all users in the org.
    
    Alternatively, you can also remove access to the Salesforce Classic console for individual users through their profiles.