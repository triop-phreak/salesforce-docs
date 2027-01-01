---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc547824af405e9d87c4cae2cc5fcb2a5fbf4672107afd6a762788884da84556
title: Configure Application Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_mobile_app_setup_configure_application_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_configure_application_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03b163387abc8743a15814ca0995110e76265f00ddfbd202417621fcb6bc3493
description: Configure essential Life Sciences Cloud mobile app settings, including default browser behavior, security controls such as password type, and user access to supported features. By using these settings, you can also control notifications, search capabilities, and the overall UI to customize the app to your needs.
products:
  - Life Sciences
release: "264"
---
# Configure Application Settings

Configure essential Life Sciences Cloud mobile app settings, including default browser behavior, security controls such as password type, and user access to supported features. By using these settings, you can also control notifications, search capabilities, and the overall UI to customize the app to your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25948e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25948e68 ">To configure application settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25948e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select the **Life Sciences Commercial** app.
2. Click **Admin Console**.
3. Select **Mobile** and then select **Application Settings**.
4. Select the default browser to use for the **View Online** functionality.
    
    The possible values include: Chrome, Safari, and Edge. If a field user doesn’t have the configured browser on their mobile device (iPad), it defaults to Safari.
5. Select the password type for the mobile app.
    
    The possible values include:
    
    - Numeric: Requires a 4-digit number with no additional validation.
    - Alpha Numeric: Requires a 4-digit number with validation. Repeating digits (for example, 1111) and sequential characters (for example, 1234) aren’t allowed.
    - Complex Numeric: Requires a password that includes letters, numbers, and symbols. The password must be from 8 through 40 characters and include at least one number, one symbol, one letter, and one uppercase letter. Repeating or sequential characters (for example, 1111, aaaa, 1234, or abcd) aren’t allowed.
6. Select the number of times the mobile app dashboard can be refreshed in an hour to manage data usage and performance.
7. Enter the full URL to download the latest version of the mobile app from the App Store.
    
    This URL can be your App Store or your organization’s mobile device management URL. The URL should contain an https:// or ftp:// protocol.
8. Select the settings that apply to your configuration based on your organization’s needs.
    1. To show the View Online option in the user’s profile menu so they can log in to the Salesforce org from the device’s web browser, select **Let users use View Online option on the home screen**.
    2. To enable users to view the source report on Salesforce, select **Let users view reports**.
        
        This setting controls whether the View Report action appears when a user taps the options menu (the three dots) on a report chart or dashboard component. When it's turned on, the menu shows both **Refresh** and **View Report**, and the user can tap View Report to open the full report in a detailed view. When it's turned off, the menu shows only **Refresh**. In both cases, the chart or dashboard visualization renders normally with all its data; only the drill-down to the detailed report view is affected.
    3. To enable app background notifications, select **Enable Background Notifications**.
    4. To enable advanced search for your users, select **Enable advanced search**.
    5. To enable advanced search for lookups, select **Use Advanced Search for lookups**.
    6. To enable advanced search for account lookups, select **Use Advanced Search for account lookups**.
    7. To let users override the lookup search fields, select **Let users override the lookup search fields**.
    8. To enable dynamic actions for your users, select **Enable Dynamic Actions**.
    9. To let users publish platform events, select **Let users publish platform events**.
    10. To suppress app upgrade prompts until the matador update date is reached, select **Hide app upgrade notifications**.
    11. To always show help text on the screen instead of only when hovering over an info icon, select **Show persistent help text always shows help text on the screen**.
    12. To show all questions leading up to a branching question on a single page, select **Enable Survey Branching Single Page**.
    13. To show a confirmation message when a survey is submitted from the mobile app, select **Enable Survey Confirmation**.
9. Save your changes.