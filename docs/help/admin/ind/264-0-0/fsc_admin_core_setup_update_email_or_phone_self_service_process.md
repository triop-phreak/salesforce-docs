---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a55e56e486b8be7187f65003bb42375c50e4688db46c82ccbca9974846e80e8
title: Set Up Update Email or Phone as a Self-Service Process for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_setup_update_email_or_phone_self_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_update_email_or_phone_self_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22b6882623dd02773e2a4e8b7754f1c96b61a05f966f5821f947a7b44ed62809
description: Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to request you to update their email address or phone number.
products:
  - Financial Services
release: "264"
---
# Set Up Update Email or Phone as a Self-Service Process for Retail Banking

Configure a self-service portal by using the Financial Services Client Portal template and give your customer community users a self-guided process to request you to update their email address or phone number.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41711e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41711e69 ">To set up the Update Email or Phone self-service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41711e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you set up the Update Email or Phone service process. See [Set Up and Configure the Update Email or Phone Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_email_or_phone.htm&release=264.0.0&type=5 "Use the Service Process Studio to enable the Update Email or Phone service process to give your agents an easy-to-follow process for capturing the contact details of your customers.").

1. Configure the Update Email or Phone service process for self-service on the Financial Services Client Portal. Complete all steps in the [Configure Self-Service for Standard Retail Banking Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm&language=en_US) topic.
2. Assign user permissions to access Named Credentials and External Credentials.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.