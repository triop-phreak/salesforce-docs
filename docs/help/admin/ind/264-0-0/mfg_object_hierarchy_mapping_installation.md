---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bdb8d354c6cadda200fb8c5795e8f03b47899d5b423f136448b4b7e77da1e5a
title: Install the Object Hierarchy Mapping Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_object_hierarchy_mapping_installation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_object_hierarchy_mapping_installation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8eb2393efb2a6b0368f5cf35e0f1a6afcf48f7e3957c2bddc2f72767f542ca36
description: To get started, install the Object Hierarchy Mapping unmanaged package in your org.
products:
  - Manufacturing
release: "264"
---
# Install the Object Hierarchy Mapping Package

To get started, install the Object Hierarchy Mapping unmanaged package in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65292e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65292e66 ">To install the package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65292e66 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

1. Log in to Salesforce.
2. Go to one of the package installer pages and provide your Salesforce log in details.
    
    Click one of these links depending on whether you want to download and install the package for your production or sandbox environment.
    
    - Production: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t5j000000IK45](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t5j000000IK45)
    - Sandbox: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t5j000000IK45](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t5j000000IK45)
3. Select to install the package for admins only, all users, or specific users only.
4. Click **Install**.
    
    The package can take a while to install. An email is sent when the installation completes.
5. Click **Done**.

After installation is complete, verify that the package called SOMSampleApp is installed. Look for this package on the Installed Packages page in Setup.