---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0af1642de5a0b947120c60ab3332332983d118d10dcdd323a6a14c46f18224d2
title: Install the Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/install_managed_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.install_managed_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee0e986e555f405a30513e33a47d7096e0415d6ff8b373a1c5b57b67376a3699
description: Add Privacy Center by installing the managed package.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Install the Managed Package

Add Privacy Center by installing the managed package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19441e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19441e34 ">To install the managed package:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19441e34 ">ModifyAllData and PrivacyCenter</td>
          </tr>
        </tbody>
      </table>

With Privacy Center you can manage how customer data is stored, deleted, and transferred in Salesforce. To perform these functions, Privacy Center permissions override field-level security. Carefully choose which users have access to your Privacy Center setup.

To install the Privacy Center managed package:

1. In the Product Specific Terms sections of your order form, copy the URL for the Privacy Center managed package.
2. In Salesforce, replace the path contents at the end of the URL (after Host name) with the path in the link provided. Press **Enter**.
3. Follow the on-screen instructions to install the managed package.
    
    Be sure to grant access and permission to users according to your company’s policies.
4. Click **Install**. A message describes the progress and a confirmation message appears after the installation is completed.

For more information, read [Install a Package](https://help.salesforce.com/s/articleView?id=xcloud.distribution_installing_packages.htm&type=5&language=en_US).