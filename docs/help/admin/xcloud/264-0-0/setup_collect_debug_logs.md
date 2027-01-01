---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 144c0f8ce92f94997d5757e4975276c378d62b846682f71dc86325c7de7cef4a
title: Collect Debug Logs for Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_collect_debug_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_collect_debug_logs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1c524da526af9655222379b6c9f1e86218e7e80cb7a4f7ddbc65a9dd30bdc2e
description: Your public users generate a large volume of events, which can quickly fill up your debug logs. When collecting debug logs for guest users, keep in mind that all your public site visitors share one guest user license. One Salesforce user represents all your site's public users.
products:
  - Security
release: "264"
---
# Collect Debug Logs for Guest Users

Your public users generate a large volume of events, which can quickly fill up your debug logs. When collecting debug logs for guest users, keep in mind that all your public site visitors share one guest user license. One Salesforce user represents all your site's public users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80983e36">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80983e36 ">To view, retain, and delete debug logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80983e36 ">View All Data</td>

          </tr>
        </tbody>
      </table>

To collect a debug log for a guest user, you set a user-based trace flag on the guest user.

1. To find the name of a guest user, from [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Sites**.
2. Select your site from the Site Label column.
3. Select **Public Access Settings** | **View Users**.
    
    Now that you have the name of your guest user, you can set the trace flag.
4. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Debug Logs**.
5. Click **New**.
6. Set the traced entity type to **User**.
7. Open the lookup for the Traced Entity Name field, and then find and select your guest user.
8. Assign a debug level to your trace flag.
9. Click **Save**.

#### See Also

- [Monitor Debug Logs](https://help.salesforce.com/s/articleView?id=xcloud.code_monitoring_debug_logs.htm&release=264.0.0&type=5 "Set trace flags to trigger logging for users, Apex classes, and Apex triggers in the Developer Console or in Setup. Monitor the resulting logs to diagnose problems in your org.")