---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73920e3c797fddeb8bbef6bb6714b4148c8183811460f3549f0d6e54436b7569
title: Set Up Manage Standing Instructions as a Self-Service Process for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_set_up_manage_standing_instructions_as_a_self_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_set_up_manage_standing_instructions_as_a_self_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ecf0ef51c7b36c9acb8d009a1a8cd7f89be1161424a27b023a46f0adceebfb2
description: Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process for managing standing instructions.
products:
  - Financial Services
release: "264"
---
# Set Up Manage Standing Instructions as a Self-Service Process for Retail Banking

Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process for managing standing instructions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145175e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145175e38 ">To set up the Manage Standing Instructions self-service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145175e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you set up the Manage Standing Instructions service process. See [Set Up and Configure the Manage Standing Instructions Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_set_up_and_configure_the_manage_standing_instructions_service_process.htm&release=264.0.0&type=5 "Use the Service Process Studio to enable the Manage Standing Instructions service process to give your agents an easy-to-follow process for capturing standing instructions from your customers.").

1. Configure the Manage Standing Instructions service process for self-service on the Financial Services Client Portal. Complete all steps in the [Configure Self-Service for Standard Retail Banking Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm&language=en_US) topic.
2. Assign user permissions to access Named Credentials and External Credentials
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.