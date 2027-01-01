---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa47f1d5846f1fe6eee3547dc4b324066dfbe2f93d7e0734053655e15567e1ca
title: Set Up Report and Replace Cards as a Self-Service Process for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_setup_report_and_replace_cards_self_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_report_and_replace_cards_self_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 215ac41cab9eb08099b12b103d75210550b4361e0ef22f3b81ccbe6e18c455e2
description: Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to report cards and request a replacement.
products:
  - Financial Services
release: "264"
---
# Set Up Report and Replace Cards as a Self-Service Process for Retail Banking

Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to report cards and request a replacement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d344033e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d344033e38 ">To set up the Report and Replace Cards self-service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d344033e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you set up the Report and Replace Cards service process. See [Set Up and Configure the Report and Replace Cards Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_report_and_replace_cards.htm&release=264.0.0&type=5 "Use the Service Process Studio to enable the Report and Replace Cards service process to give your agents an easy-to-follow process for capturing customer requests to report and replace cards.").

1. Configure the Report and Replace Cards service process for self-service on the Financial Services Client Portal. Complete all the steps in the [Configure Self-Service for Standard Retail Banking Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm&language=en_US) topic.
2. Assign user permissions to access Named Credentials and External Credentials
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.