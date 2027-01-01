---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43d7ba1a8c1910e551b9ea9e2e274748ad479ccf516458ae7fd02c7f9a52759c
title: Install the Actuals Calculation Field and Permission Set Prebuilt App Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_actuals_dpe_first_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_actuals_dpe_first_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 957dac39a50247d9bf0fb9ddbc3fa14d741bd9a0223d12f9f6561c2c90fcd142
description: To get access to a custom field and a permission set for the Calculate Actuals Using Data Processing Engine prebuilt app, first install an unmanaged package in Salesforce. The custom field Calculate actual values using DPE can be added to the Sales Agreement record page layout. The permission set Data Processing Engine Based Actuals Calculation for Sales Agreements can be assigned to admins, account managers, and sales managers who manage sales agreements.
products:
  - Manufacturing
release: "264"
---
# Install the Actuals Calculation Field and Permission Set Prebuilt App Package

To get access to a custom field and a permission set for the Calculate Actuals Using Data Processing Engine prebuilt app, first install an unmanaged package in Salesforce. The custom field Calculate actual values using DPE can be added to the Sales Agreement record page layout. The permission set Data Processing Engine Based Actuals Calculation for Sales Agreements can be assigned to admins, account managers, and sales managers who manage sales agreements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94189e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94189e63 ">To install the package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94189e63 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

1. In a browser, enter the installation URL.
    
    Choose the installation URL based on where you want to install the package.
    
    - Production: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tB0000000eM2b](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tB0000000eM2b)
    - Sandbox: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tB0000000eM2b](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tB0000000eM2b)
2. Enter your username and password for the Salesforce org where you want to install the package, and then click **Log In**.
3. Select **Install for All Users**, and click **Install**.
    
    The package can take a while to install. An email is sent when the installation is completed.
4. Click **Done**.
    
    Check the Installed Packages page in Setup to verify that the Actuals Calculation Field and Permission Set package is installed.