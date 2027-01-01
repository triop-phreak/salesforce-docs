---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc6e4e709f8c1445a23e8bbe6c5b6d98f3ae60c1fbc1f4acc039f696806c72ca
title: Install the Manufacturing Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datakit_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datakit_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68aba94c7420fdb87edd0893f1d12a9cc3f62a99cab07bbb8af8e8d20f4463e3
description: To start using the predefined data streams and calculated insights that come with the Manufacturing data kit in your org, install the Manufacturing Data Kit package
products:
  - Manufacturing
release: "264"
---
# Install the Manufacturing Data Kit

To start using the predefined data streams and calculated insights that come with the Manufacturing data kit in your org, install the Manufacturing Data Kit package

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9182e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9182e72 ">To use <span>Data 360</span> for Manufacturing Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9182e72 ">
              <p>Salesforce org: Manufacturing Cloud </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud
                Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Ensure that you’re logged into the Salesforce org where you want to install the package.

1. In a web browser, enter the installation URL: [https://sf-industries.my.salesforce-sites.com/manufacturingdatakit](https://sf-industries.my.salesforce-sites.com/manufacturingdatakit).
2. Enter your username and password for the Salesforce org where you want to install the package, and then click **Log In**.
3. Select the audience for the installation. For example, Install for Admins Only.
4. Click **Install**.
    
    Installation takes a while. You can safely leave this page. You receive an email when installation is complete.
5. Click **Done**.

To verify that the package is installed, in Setup, go to Installed Packages and look for the name of the package.