---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f2e42e743cc079299b7835be4bdc8a1845d3293050e964bb1d7289a9fe090c2
title: Set Up Request Statement Copies as a Self-Service Process for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_set_up_request_statement_copies_as_a_self_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_set_up_request_statement_copies_as_a_self_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 598954f56560e584dd5393c5761828701b2ff24b8df5be09b307051deb0a1c3f
description: Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to request statement copies of their accounts.
products:
  - Financial Services
release: "264"
---
# Set Up Request Statement Copies as a Self-Service Process for Retail Banking

Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to request statement copies of their accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d138548e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138548e38 ">To set up the Request Statement Copies self-service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138548e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you set up the Request Statement Copies service process. See [Set Up and Configure the Request Statement Copies Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_set_up_and_configure_the_request_statement_copies_service_process.htm&release=264.0.0&type=5 "Use the Service Process Studio to enable the Request Statement Copies service process to give your agents an easy-to-follow process for capturing statement copies request.").

1. Configure the Request Statement Copies service process for self-service on the Financial Services Client Portal. Complete all steps in the [Configure Self-Service for Standard Retail Banking Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm&language=en_US) topic.
2. Assign user permissions to access Named Credentials and External Credentials
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.