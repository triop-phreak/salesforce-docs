---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8f100030ef809d8bc89fb60d89d73481b8c85a84f4df1088aa50ee3a1cd24b2
title: Set Up Manage Beneficiaries as a Self-Service Process for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_set_up_manage_beneficiaries_as_a_self_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_set_up_manage_beneficiaries_as_a_self_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ced7ca96202b5a221a0d6fbf91693799524eaa7df2659e7b7ddad06e448c378
description: Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to add or modify beneficiaries.
products:
  - Financial Services
release: "264"
---
# Set Up Manage Beneficiaries as a Self-Service Process for Retail Banking

Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to add or modify beneficiaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d359153e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d359153e57 ">To set up the Manage Beneficiaries self-service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d359153e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before you begin, [Setup and Configuration of the Manage Beneficiaries Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configuration_of_the_manage_beneficiaries_service_process.htm&release=264.0.0&type=5 "Give your service reps an easy-to-follow process to help manage beneficiaries by enabling the Manage Beneficiaries service process through Service Process Studio.").

1. On the Financial Services Client portal, [configure the Manage Beneficiaries service process for self-service](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm&language=en_US).
2. Assign user permissions to access Named Credentials and External Credentials
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.