---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e581651d5a4b7dc9479831a50983c447d0f430226949c1ac4b0d493e8fa61dd9
title: Install Advanced Account Forecasts with Opportunity Line Item Schedules Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_opptylineitemschedules_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_opptylineitemschedules_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d424a8152f3a8a9451a2e8f4dbbc0dddc5312652b859751b2b4c48e67419810b
description: To configure and use the Advanced Account Forecasts with Opportunity Line Item Schedules prebuilt app, first install the Advanced Account Forecasts with Opportunity Line Item Schedules unmanaged package in your Salesforce org. The package contains four Data Processing Engine (DPE) definition templates.
products:
  - Manufacturing
release: "264"
---
# Install Advanced Account Forecasts with Opportunity Line Item Schedules Package

To configure and use the Advanced Account Forecasts with Opportunity Line Item Schedules prebuilt app, first install the Advanced Account Forecasts with Opportunity Line Item Schedules unmanaged package in your Salesforce org. The package contains four Data Processing Engine (DPE) definition templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87622e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87622e63 ">To install the Advanced Account Forecasts with Opportunity Line Item Schedules
              package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87622e63 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

You can also manually create a package in the Learning trial org, add the components to the package, and then deploy the package in the target org. Unless you customize the prebuilt app in the Learning Trial org and want to deploy the customized version in your org, we recommend that you directly deploy the package in your org.

1. In a browser, enter the installation URL.
    
    The installation URL varies depending on where you want to install the package:
    
    - Production:[https://login.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000THtV](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000THtV)
    - Sandbox: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000THtV](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000THtV)
2. Enter your username and password for the Salesforce org where you want to install the package, and then click **Log In**.
3. Select **Install for All Users**, and click **Install**.
    
    The package can take a while to install. An email is sent when the installation is completed.
4. Click **Done**.
5. After the installation is complete, verify that the package is available in your org.
    1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
    2. Verify that the Advanced Account Forecasts with Opportunity Line Item Schedules package is available on the page.
    3. Click the package name link.
    4. To view the list of the included components and their types, click **View Components**.