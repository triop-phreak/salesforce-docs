---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de320c382de4089bc19eb759be97d5f3770b02a576dfe7321f3e2d94fabae954
title: Install the Data Processing Engine Edits Prebuilt App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_easy_dpe_edit_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_easy_dpe_edit_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4cbb5637b706e6def093db297bd795438c84ffb7478fa8a3e66de3aa2954274
description: Get easy access to the Data Processing Engine Edits for Rebates prebuilt app by directly installing a package in your org. You can also manually create a package in the learning org, add the app to the package, and then deploy the package in the target org. Unless you customize the prebuilt app in the learning org and want to deploy the customized version in your org, we recommend that you directly deploy the package in your org.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Install the Data Processing Engine Edits Prebuilt App

Get easy access to the Data Processing Engine Edits for Rebates prebuilt app by directly installing a package in your org. You can also manually create a package in the learning org, add the app to the package, and then deploy the package in the target org. Unless you customize the prebuilt app in the learning org and want to deploy the customized version in your org, we recommend that you directly deploy the package in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27293e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27293e63 ">To install the package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27293e63 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

1. Log in to your salesforce.com account as a system admin.
2. To install the package, click one of the following links.
    
    For production orgs: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t5i000000lepp](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t5i000000lepp)
    
    For sandbox orgs: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t5i000000lepp](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t5i000000lepp)
3. If prompted, provide your login credentials.
4. Select to install the package for admins only, all users, or specific users only.
5. Click **Install**.
    
    The package can take a while to install. You receive an email when the installation completes.
6. Click **Done**.
7. After the installation is complete, check to see if the package is available in your org.
    1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
    2. Verify that the package Data Processing Engine Edits: Aggregate by Member with Item Details is listed on the page.
    3. Click the package name hyperlink.
    4. Click **View Components**.
        
        You can view the list of included metadata components and their type.

To get started, go to the App Launcher, and find the prebuilt app Data Processing Engine Edit.