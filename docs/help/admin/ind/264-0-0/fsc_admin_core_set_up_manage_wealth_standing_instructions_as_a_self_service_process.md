---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ac9100d9c2c5b36df260b03cf7f7fa86eb71f3620b696aedbdd403ff2ffe741
title: Set Up Manage Standing Instructions as a Self-Service Process for Wealth Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_set_up_manage_wealth_standing_instructions_as_a_self_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_set_up_manage_wealth_standing_instructions_as_a_self_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e00159e29eae7125f05f008a4cabfb19a7528a5fc616504e02c2700d515e3a8
description: Configure a self-service portal using the Financial Services Client Portal template and give your customer community users a self-guided process to Manage Standing Instructions.
products:
  - Financial Services
release: "264"
---
# Set Up Manage Standing Instructions as a Self-Service Process for Wealth Banking

Configure a self-service portal using the Financial Services Client Portal template and give your customer community users a self-guided process to Manage Standing Instructions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d281013e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d281013e69 ">To set up the Manage Standing Instructions self-service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d281013e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin, [Setup and Configuration of the Manage Standing Instructions Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configuration_of_the_manage_standing_instructions_service_process.htm&release=264.0.0&type=5 "Use the Service Process Studio to enable the Manage Standing Instructions service process to give your service reps an easy-to-follow process for capturing the customer requests to add or delete standing instructions.").

1. On the Financial Services Client portal, [configure the Manage Standing Instructions service process for self-service](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm&release=264.0.0&type=5 "Configure the prebuilt financial service processes for self-service so that customer community users can initiate the service processes directly from a self-service portal, such as the Financial Services Client Portal.").
2. Assign user permissions to access Named Credentials and External Credentials.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.