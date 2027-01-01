---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4c5b0e7c2e66ee60ee2a8f70bda88867cd0febca82c770aff94941049a1090d
title: Install and Deploy the Household API for Wealth Management Unmanaged Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_household_api_setup_install_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_install_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4888bb34828df5bb924b25553563731f59d52f89a077bced3da2818295b8a3e0
description: Install the Household API for Wealth Management unmanaged package to access the Household API Retrieval Summary Definition that retrieves details about a household.
products:
  - Financial Services
release: "264"
---
# Install and Deploy the Household API for Wealth Management Unmanaged Package

Install the Household API for Wealth Management unmanaged package to access the Household API Retrieval Summary Definition that retrieves details about a household.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d358759e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d358759e72 ">To configure Household API Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d358759e72 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extensions </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d358759e72 ">To generate a Data Processing Engine definition for record aggregation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d358759e72 ">Record Aggregation Access</td>

          </tr>
        </tbody>
      </table>

1. Enter the URL for the package into your browser navigation bar, and press **Enter**.
    
    URL: https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4W000002w6te
2. Enter your Salesforce credentials.
3. Select the audience for the installation.
4. Click **Install**.
    
    The installation can take a while. You can safely navigate away from this page. You will receive an email when the installation is complete.
    
    To verify that the package is installed, go to Installed Packages in Setup, and look for the name of the package.