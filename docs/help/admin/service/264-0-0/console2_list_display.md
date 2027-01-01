---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42916eb65d614a83b03d1557da75be8310fca1022601954064a2091026af288d
title: Choose How Lists Display in a Salesforce Console in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console2_list_display.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console2_list_display.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b61b65caed2f11d414f8185c47c4d5c845168da2df1c569a0adfbd438707903c
description: Administrators can change how lists appear to console users.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Choose How Lists Display in a Salesforce Console in Salesforce Classic

Administrators can change how lists appear to console users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8750e41">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e41 ">To choose how lists display:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e41 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

In a console, you can display lists in one of three ways:

 
| List Type | Description |
| --- | --- |
| Full screen, unpinned | Lists are visible only when the navigation tab is selected. When you select a record from the list, it opens in a new tab. |
| Pinned to top | Lists appear at the top of the page and are always visible. When you select a record from the list, it opens in a new tab below the list. |
| Pinned to left | Lists appear on the left side of the page and are always visible. When you select a record from the list, it opens in a new tab to the right of the list. |

1. From Setup, enter Apps in the Quick Find box, then select **Apps**.
2. Select a console app.
3. Click **Edit**.
4. Choose how you want lists to display. If you choose pinned lists, specify a default size, in pixels or percentage of screen space.
5. Click **Save**.

#### See Also

- [Resize and Minimize Pinned Lists in a Salesforce Console in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.console2_resizing_lists.htm&release=264.0.0&type=5 "If an administrator has turned on pinned lists and chosen where they display on screen, you can resize and minimize the lists.")
- [Console Configurable Features in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.console2_configuration.htm&release=264.0.0&type=5 "An administrator must enable and configure most console features to determine how console users view and work with data.")