---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8a21a954ec8d55a26409317ca264246fa2439ca6c4b00d86c1b353a08773ab7
title: Install Product Registration Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_productregistration_install_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_productregistration_install_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1302fec87e0412e41514500fb715203864e3a3fce021efb36374794784764144
description: To configure and use the Product Registration app, first install the Product Registration unmanaged package in your Salesforce org. The package contains Lightning Web Component bundles, a Lightning Page, a tab, and a permission set.
products:
  - Manufacturing
release: "264"
---
# Install Product Registration Package

To configure and use the Product Registration app, first install the Product Registration unmanaged package in your Salesforce org. The package contains Lightning Web Component bundles, a Lightning Page, a tab, and a permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77842e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77842e63 ">To install the Product Registration package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77842e63 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

You can also manually create a package in the Learning trial org, add the components to the package, and then deploy the package in the target org. Unless you customize the prebuilt app in the Learning Trial org and want to deploy the customized version in your org, we recommend that you directly deploy the package in your org.

1. In a browser, enter the installation URL.
    
    The installation URL varies depending on where you want to install the package:
    
    - Production: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tB0000000R84p](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tB0000000R84p)
    - Sandbox: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tB0000000R84p](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tB0000000R84p)
2. Enter your username and password for the Salesforce org where you want to install the package, and then click **Log In**.
3. Select **Install for All Users**, and click **Install**.
    
    ![The Install Data Processing Engine Debug page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_productregistration_pacakge_install.png)
    
    The package can take a while to install. An email is sent when the installation is completed.
4. Click **Done**.
5. After the installation is complete, verify that the package is available in your org.
    1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
    2. Verify that the Product Registration package is available on the page.
    3. Click the package name link.
    4. To view the list of the included metadata components and their type, click **View Components**.