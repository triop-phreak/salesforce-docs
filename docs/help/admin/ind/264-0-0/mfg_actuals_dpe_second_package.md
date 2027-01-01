---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c790946133719e7abaea923f4963ab9c93e9e1b24d3439a4eb1b880816deb61e
title: Install the Actuals Calculation Flow and DPE Prebuilt App Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_actuals_dpe_second_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_actuals_dpe_second_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5de46929724fb205326b9e94385af7cbd0e4ecb9eceb1a5b234a655e710c2835
description: To get access to a Data Processing Engine template and a scheduled flow template for the Calculate Actuals Using Data Processing Engine prebuilt app, install an unmanaged package in Salesforce. The Data Processing Engine template Calculate Actual Products Quantity Revenue can be cloned and activated for use. The Calculate Actual Products Quantity Revenue Scheduled Flow can be saved and activated for use.
products:
  - Manufacturing
release: "264"
---
# Install the Actuals Calculation Flow and DPE Prebuilt App Package

To get access to a Data Processing Engine template and a scheduled flow template for the Calculate Actuals Using Data Processing Engine prebuilt app, install an unmanaged package in Salesforce. The Data Processing Engine template Calculate Actual Products Quantity Revenue can be cloned and activated for use. The Calculate Actual Products Quantity Revenue Scheduled Flow can be saved and activated for use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17689e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17689e63 ">To install the package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17689e63 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

1. In a browser, enter the installation URL.
    
    Choose the installation URL based on where you want to install the package.
    
    - Production: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tB0000000eM3K](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tB0000000eM3K)
    - Sandbox: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tB0000000eM3K](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tB0000000eM3K)
2. Enter your username and password for the Salesforce org where you want to install the package, and then click **Log In**.
3. Select **Install for All Users**, and click **Install**.
    
    The package can take a while to install. An email is sent when the installation is completed.
4. Click **Done**.
    
    Check the Installed Packages page in Setup to verify that the Actuals Calculation Flow and DPE package is installed.