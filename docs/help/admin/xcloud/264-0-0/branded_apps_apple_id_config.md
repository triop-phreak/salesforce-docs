---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 587a9da99f0027abe440804658135fc7aac5aaf202d3a4ca2015088687bbef84
title: Configure Your Branded App with Apple
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_apple_id_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_apple_id_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 621d45a033dbbd45529d3ee51bbb296e2938b11ea379088d3167f1bd21f2e317
description: Configure Sign In with Apple from your Apple developer account.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Configure Your Branded App with Apple

Configure Sign In with Apple from your Apple developer account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28925e85">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28925e85 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28925e85 ">Manage mySalesforce Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28925e85 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28925e85 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28925e85 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28925e85 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Manage Auth. Providers</p>
            </td>

          </tr>
        </tbody>
      </table>

Keep in mind that the Apple API sends the user’s name and email to your branded app the first time that the user logs in only.

1. Sign in to your Apple developer account.
2. Register an App ID for your branded app. According to [Register an Apple ID](https://help.apple.com/developer-account/#/dev1b35d6f83) in Apple Help:
    1. In [Certificates, Identifiers & Profiles](https://developer.apple.com/account/resources), select Identifiers from the sidebar, then click the Add button (**+**) in the upper-left corner.
    2. Select App IDs from the list of options and click **Continue**.
    3. From the options, confirm App ID type is automatically selected and click **Continue**.
    4. Enter a name or description for the App ID in the Description field.
        
        On your App ID configuration page, notice that the Team ID is the same as the App ID Prefix. You need the Team ID later.
    5. Select the corresponding checkboxes to enable the app capabilities you want to use.
        
        The capabilities available to your type of app and program membership appear under Capabilities. Not all capabilities are eligible for all platforms.
    6. Click **Continue**, then Review the registration information, and click **Register**.
3. Associate your website to your branded app. According to [Configure Sign In with Apple for the web](https://help.apple.com/developer-account/#/dev1c0e25352) in Apple Help:
    1. In [Certificates, Identifiers & Profiles](https://developer.apple.com/account/resources), select Identifiers from the sidebar, then click the Add button (+) in the upper-left corner.
    2. Select Services ID and click **Continue**.
    3. Enter the Services ID description and provide a unique identifier for your website.
    4. Register the Services ID and select it from the list to start configuration.
    5. Select Sign in with Apple and click **Configure**.
    6. In the modal that appears, select your app from the list of primary App IDs that is related to your website.
    7. Under Website URLs, provide your domains, subdomains, or return URLs as a comma-delimited list. You must provide at least one domain or subdomain.
        
        You can get the fully qualified domain name from the Domains page in Salesforce Setup. For employees, specify your My Domain login URL. For customers and partners, specify your site domain.
        
        For Return URLs, enter a placeholder. Later, you populate this field with the Salesforce callback URL.
    8. Click **Done** to store your configuration.
    9. Click **Continue**.
    10. Review the configuration and click **Save**.