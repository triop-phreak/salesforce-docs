---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 570e044b61d63d6ca9d73286a38b30286bd41f6f5a62e5eb4d20fb8c986e4038
title: Install Order Visibility Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_ordervisibility_install_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_install_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91556a5ef455819645263771d350e1110dffb57be628980e94c5b2a40fdac48e
description: To configure and use the Order Visibility app, first install the Order Visibility unmanaged package in your Salesforce org. The package contains two permission sets, a custom field, and two Apex classes.
products:
  - Manufacturing
release: "264"
---
# Install Order Visibility Package

To configure and use the Order Visibility app, first install the Order Visibility unmanaged package in your Salesforce org. The package contains two permission sets, a custom field, and two Apex classes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74283e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74283e63 ">To install the Order Visibility package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74283e63 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

You can also manually create a package in the Learning trial org, add the components to the package, and then deploy the package in the target org. Unless you customize the prebuilt app in the Learning Trial org and want to deploy the customized version in your org, we recommend that you directly deploy the package in your org.

1. In a browser, enter the installation URL.
    
    The installation URL varies depending on where you want to install the package:
    
    - Production: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000TF8X](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000TF8X)
    - Sandbox: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000TF8X](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000TF8X)
2. Enter your username and password for the Salesforce org where you want to install the package, and then click **Log In**.
3. Select **Install for All Users**, and click **Install**.
    
    ![The Install Order Visibility package page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/ordervisibility_installpackage.png)
    
    The package can take a while to install. An email is sent when the installation is completed.
4. Click **Done**.
5. After the installation is complete, verify that the package is available in your org.
    1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
    2. Verify that the Order Visibility package is available on the page.
    3. Click the package name link.
    4. To view the list of the included components and their types, click **View Components**.

Add the Order custom field to the Case page layout and the Cases related list to the Order page layout.