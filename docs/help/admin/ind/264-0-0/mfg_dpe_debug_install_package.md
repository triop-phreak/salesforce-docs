---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21356338deb27ff1555d7f4528458f0d7e7b5693233b7fe7e18c80322150c211
title: Install the Data Processing Engine Debug Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_dpe_debug_install_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_install_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e72763c84d8e0d57ec43178ed59eee11bbe43fa40289b528192d42afc0ca4d3
description: To configure and use the Data Processing Engine Debug app, first install the Data Processing Engine Debug unmanaged package in Salesforce.
products:
  - Manufacturing
release: "264"
---
# Install the Data Processing Engine Debug Package

To configure and use the Data Processing Engine Debug app, first install the Data Processing Engine Debug unmanaged package in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57574e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57574e63 ">To install the package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57574e63 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

1. In a browser, enter the installation URL.
    
    Choose the installation URL based on where you want to install the package:
    
    - Production: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t5i000000lfY7](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t5i000000lfY7)
    - Sandbox: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t5i000000lfY7](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t5i000000lfY7)
2. Enter your username and password for the Salesforce org where you want to install the package, and then click **Log In**.
3. Select **Install for All Users**, and click **Install**.
    
    ![The Install Data Processing Engine Debug page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_install_package.png)
    
    The package can take a while to install. An email is sent when the installation is completed.
4. Click **Done**.

Check the Installed Packages page in Setup to verify that the Data Processing Engine Debug package is installed.

![The Data Processing Engine Debug package on the Installed Packages page in Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_installed_packages.png)