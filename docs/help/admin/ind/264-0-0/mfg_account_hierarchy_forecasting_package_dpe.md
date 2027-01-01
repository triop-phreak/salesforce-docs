---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97499de7b4a3585248b7862a1cee76e46425ef071e6b1cfe3bdcfe85f0f4a9e3
title: Install the Account Hierarchy DPEs and Forecast Set Prebuilt App Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_account_hierarchy_forecasting_package_dpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_account_hierarchy_forecasting_package_dpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70fe4290b86b8d0d538dceed9ed9d9caa95e6f121b57ba90e48db9146259bf08
description: To get access to Data Processing Engine templates, a sample forecast set, and a sample period group for the Calculate Forecasts for Accounts in a Hierarchy prebuilt app, first install an unmanaged package in Salesforce. You can clone the Data Processing Engine templates and activate the new definitions after you install the package. The period group and the forecast set can be edited as per your business requirements.
products:
  - Manufacturing
release: "264"
---
# Install the Account Hierarchy DPEs and Forecast Set Prebuilt App Package

To get access to Data Processing Engine templates, a sample forecast set, and a sample period group for the Calculate Forecasts for Accounts in a Hierarchy prebuilt app, first install an unmanaged package in Salesforce. You can clone the Data Processing Engine templates and activate the new definitions after you install the package. The period group and the forecast set can be edited as per your business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25050e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e63 ">To install the package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25050e63 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

1. In a browser, enter the installation URL.
    
    Choose the installation URL based on where you want to install the package.
    
    - Production: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000lEQv](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000lEQv)
    - Sandbox: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000lEQv](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000lEQv)
2. Enter your username and password for the Salesforce org where you want to install the package, and then click **Log In**.
3. Select **Install for All Users**, and click **Install**.
    
    The package can take a while to install. An email is sent when the installation is completed.
4. Click **Done**.
    
    Check the Installed Packages page in Setup to verify that the Account Hierarchy DPEs and Forecast Set package is installed.