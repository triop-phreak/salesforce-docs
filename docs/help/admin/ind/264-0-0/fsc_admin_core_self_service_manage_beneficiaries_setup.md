---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e53ee92f87a8b336f3cd9a747e0e72daf57fdf52471da9631599e21c06c5b71
title: Set Up Manage Beneficiaries as a Self-Service Process for Wealth Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_self_service_manage_beneficiaries_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_self_service_manage_beneficiaries_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 258e1538f0ce6aaad9820ab91a044f2da229e357f5a9590abc98cf440705e081
description: Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to manage beneficiaries for investment accounts.
products:
  - Financial Services
release: "264"
---
# Set Up Manage Beneficiaries as a Self-Service Process for Wealth Banking

Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to manage beneficiaries for investment accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d172589e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172589e57 ">To set up the Manage Beneficiaries self-service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172589e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before you begin, [set up and configure the Manage Beneficiaries service process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_manage_beneficiaries_setup_configure.htm&release=264.0.0&type=5 "Give your service reps a simple way to record customer requests to add or change primary and contingent beneficiaries by enabling the Manage Beneficiaries service process through Service Process Studio.").

1. On the Financial Services Client portal, [configure the Manage Beneficiaries service process for self service](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm&release=264.0.0&type=5 "Configure the prebuilt financial service processes for self-service so that customer community users can initiate the service processes directly from a self-service portal, such as the Financial Services Client Portal.").
2. Assign user permissions to access Named Credentials and External Credentials.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.