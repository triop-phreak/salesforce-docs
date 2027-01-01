---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a715473c7f2e283ff2c2f4ce882844c5753e420a2b498cfbfbaa492c71b8103
title: Install Packages for Advanced Account Forecast Product Category
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_aaf_product_category_import_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_product_category_import_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a81f4c0361f9826861543e622aaaec913130f4e92384a75715ea44dc76d1cc2c
description: Install the packages that you created in your Learning trial org into your Salesforce org.
products:
  - Manufacturing
release: "264"
---
# Install Packages for Advanced Account Forecast Product Category

Install the packages that you created in your Learning trial org into your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82486e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82486e66 ">To install the package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82486e66 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

Before installing the packages, ensure Advanced Account Forecasting and Data Pipelines are enabled in your org. For more information, see [Enable Features for Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&release=264.0.0&type=5 "Turn on settings in Setup to enable Manufacturing Cloud features. To get started with certain features, you must set up some prerequisites and additional configurations.").

1. Log in to your Salesforce org where you want to install the packages.
2. For each Installation URL that you wrote down, replace the domain in the installation URL with your Salesforce (target org) domain name. Then open the links.
    
    For example, if the Installation URL is `https://login.salesforce.com/packaging/installPackage.apexp?p0=04tBxxxxxxx17x` and your target org domain name is `https://curious-einstein-dev-ed.my.salesforce.com`, then the installer page URL is `https://curious-einstein-dev-ed.my.salesforce.com/packaging/installPackage.apexp?p0=04tBxxxxxxx17x`.
3. On the install page, choose whether to install the package for admins only, all users, or specific profiles.
4. Click **Install**.
    
    The packages can take a while to install. An email is sent when the installation completes.
5. Click **Done**.

After installation is complete, verify that the packages were installed. Look for the packages on the Installed Packages page in Setup.