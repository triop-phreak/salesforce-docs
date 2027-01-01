---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68d43f037472d9999b25666711976c3a7dec520c66149d8306eea4c15c8811b7
title: Install the Financial Services Cloud Data Kit (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_install_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_install_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebed9023ae9b5009ae76cf3edb7f4d9763560204f04981fd189fd1860086e096
description: For access to the Financial Services Cloud DMO Mappings, Data Streams, and Calculated Insights in Data 360, install the Financial Services Data Kit.
products:
  - Financial Services
release: "264"
---
# Install the Financial Services Cloud Data Kit (Managed Package)

For access to the Financial Services Cloud DMO Mappings, Data Streams, and Calculated Insights in Data 360, install the Financial Services Data Kit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d293295e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d293295e75 ">To install the data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d293295e75 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

Log in to the Salesforce org where you want to install the Financial Services Data Kit.

1. Enter the URL for the package into your browser navigation bar, and press **Enter**.
    
    URL: https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4W000002njjd
2. Enter your Salesforce credentials.
3. Select the audience for the installation.
4. Click **Install**.
    
    To verify that the package is installed, go to Installed Packages in Setup, and look for the name of the package.

#### See Also

- [Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_package_kits.htm&type=5&language=en_US)