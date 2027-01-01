---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00fc3d7e2b11fddac41327babd2ef78b94449471c704048ecdbc4062985d9185
title: Install the Rebate Transaction Qualification Check Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/rebates_prebuilt_rebate_calculations_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.rebates_prebuilt_rebate_calculations_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecc106b6bf9c1f67c2af998953afe640885f75996aa924bba951adc49b8ae6c5
description: To get access to the screen flow for the Calculate Forecasts for Accounts in a Hierarchy prebuilt app, first install the Rebate Transaction Qualification Check package in Salesforce. You can clone and customize the Rebate Transaction Qualification Check flow as per your business requirements.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Install the Rebate Transaction Qualification Check Package

To get access to the screen flow for the Calculate Forecasts for Accounts in a Hierarchy prebuilt app, first install the Rebate Transaction Qualification Check package in Salesforce. You can clone and customize the Rebate Transaction Qualification Check flow as per your business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33008e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33008e63 ">To install the package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33008e63 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

1. In a browser, enter the installation URL. Choose the installation URL based on where you want to install the package.
    - Production: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000S1Ar](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000S1Ar)
    - Sandbox: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000S1Ar](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000S1Ar)
2. Enter your username and password for the Salesforce org where you want to install the package, and then click **Log In**.
3. Select **Install for All Users**, and click **Install**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)
    
    Note The package can take a while to install. An email is sent when the installation is completed.
4. Click **Done**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)
    
    Note Check the Installed Packages page in Setup to verify that the Rebate Transaction Qualification Check package is installed.