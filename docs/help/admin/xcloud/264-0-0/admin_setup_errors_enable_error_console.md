---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dea14bc4251e015fbe221a82675e972778d5d9702125d21ce0e00bb4f0eab3c
title: Enable the Error Console in Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_setup_errors_enable_error_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_setup_errors_enable_error_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53504d6ae80d38f08bbcee1efd08c4c3d13036f5884611f3834b307559fc026c
description: Enable or disable the Error Console for your users. The console collects warnings and non-fatal errors so you can see them when it’s convenient, instead of being an interruption. The Error Console setting applies to all users of your org.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Enable the Error Console in Setup

Enable or disable the Error Console for your users. The console collects warnings and non-fatal errors so you can see them when it’s convenient, instead of being an interruption. The Error Console setting applies to all users of your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d34680e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34680e56 ">To modify user interface settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34680e56 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Salesforce recommends enabling the Error Console in all orgs. When you know how to use it, it’s a better experience for all users.

1. From Setup, enter User Interface in the Quick Find box, then select **User Interface**.
2. Select **Use Error Console for error reporting in Lightning Experience** in the **Advanced** section.
    
    To disable the Error Console, deselect this setting.
3. Click **Save**.

#### See Also

- [View Errors in the Error Console](https://help.salesforce.com/s/articleView?id=xcloud.admin_setup_errors_error_console.htm&release=264.0.0&type=5 "When enabled, the Error Console captures and shows component and page errors without interrupting your work in Salesforce. The console collects non-fatal errors so you can see them when it’s convenient for you, and they don’t require interaction. Fatal errors still show in error windows that you must dismiss before continuing. The Error Console also collects fatal errors for later inspection.")