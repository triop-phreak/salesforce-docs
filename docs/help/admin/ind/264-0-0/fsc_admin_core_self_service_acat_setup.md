---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8d92d29de2a3507218945d26d5518778e8d1636727df8aa98bb1870cb83b775
title: Set Up Initiate Automated Customer Account Transfer as a Self-Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_self_service_acat_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_self_service_acat_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a05f63f123b9668ac59eb8fbb8ee6423bebbb107bed6b9c4d69786d61ee409f7
description: Configure a self-service portal from using the Financial Services Client Portal template and give your customer community users a self-guided process to transfer securities.
products:
  - Financial Services
release: "264"
---
# Set Up Initiate Automated Customer Account Transfer as a Self-Service Process

Configure a self-service portal from using the Financial Services Client Portal template and give your customer community users a self-guided process to transfer securities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108019e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108019e64 ">To set up the Initiate Automated Customer Account Transfer self-service
              process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108019e64 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before you begin, see [Setup and Configuration of the Initiate Automated Customer Account Transfer Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_setup_configure_xml.htm&release=264.0.0&type=5 "Your customers can use the Initiate Automated Customer Account Transfer (ACAT) service process to raise requests for transferring securities from one trading account to another, at a different brokerage firm or bank.").

1. On the Financial Services Client portal, [configure the Initiate Automated Customer Account Transfer service process for self-service](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm&release=264.0.0&type=5 "Configure the prebuilt financial service processes for self-service so that customer community users can initiate the service processes directly from a self-service portal, such as the Financial Services Client Portal.").
2. Assign user permissions to access Named Credentials and External Credentials.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.