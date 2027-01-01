---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37eadef652884d92c911a3d45bbba1ff7da8b87df76050d2a2e8bf9052dc66ed
title: Install the Account Hierarchy Custom Fields and Permissions Prebuilt App Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_account_hierarchy_forecasting_package_custom_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_account_hierarchy_forecasting_package_custom_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82f0f46b403cb65572f8f1f18e7747245d30b9ca0948022cc990bd1d338f2609
description: To get access to custom fields, permission sets, dimension sources, and apex classes and triggers for the Calculate Forecasts for Accounts in a Hierarchy prebuilt app, first install an unmanaged package in Salesforce. The custom fields are added to the Advanced Account Forecast Fact object when you install the package. The permission set can be assigned to admins and account managers who manage forecasts.
products:
  - Manufacturing
release: "264"
---
# Install the Account Hierarchy Custom Fields and Permissions Prebuilt App Package

To get access to custom fields, permission sets, dimension sources, and apex classes and triggers for the Calculate Forecasts for Accounts in a Hierarchy prebuilt app, first install an unmanaged package in Salesforce. The custom fields are added to the Advanced Account Forecast Fact object when you install the package. The permission set can be assigned to admins and account managers who manage forecasts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19061e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19061e63 ">To install the package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19061e63 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

1. In a browser, enter the installation URL. Choose the installation URL based on where you want to install the package.
    
    |  |  |
    | --- | --- |
    | Production: | [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000l6I5](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000l6I5) |
    | Sandbox: | [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000l6I5](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000l6I5) |
2. Enter your username and password for the Salesforce org where you want to install the package, and then click **Log In**.
3. Select **Install for All Users**, and click **Install**.
    
    The package can take a while to install. An email is sent when the installation is completed.
4. Click **Done**.
    
    Check the Installed Packages page in Setup to verify that the Account Hierarchy Custom Fields and Permissions package is installed.