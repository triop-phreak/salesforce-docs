---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58ad2b90f779aa1cee3a22fe53cc31296d9354297712710a8fc162d814bb2f97
title: Provision Users with Required Profiles and Auto-Create User Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_provision_users_and_auto_create_user_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_provision_users_and_auto_create_user_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e6f220a9cb12f150091efd9721f42bc7ed561a6dd8dd477055c949f67028875
description: Bulk provision all imported employees by assigning them the required profiles and permissions. After you complete the initial provisioning process, automatically create user records for new employee entries in Salesforce without rerunning the provisioning.
products:
  - Service Cloud
release: "264"
---
# Provision Users with Required Profiles and Auto-Create User Records

Bulk provision all imported employees by assigning them the required profiles and permissions. After you complete the initial provisioning process, automatically create user records for new employee entries in Salesforce without rerunning the provisioning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158281e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158281e55 ">To perform provisioning and auto-create users in Salesforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158281e55 ">
              <p style="margin-bottom:0;">Salesforce Administrator and Customer Community Plus Login User profiles along
                with the Employee Management user permission.</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you provision users and auto-create user records, you [must import employees from Workday](https://help.salesforce.com/s/articleView?id=service.es_import_employee_from_workday.htm&release=264.0.0&type=5 "To import employee details from Workday to Salesforce, enable the integration feature to establish a connection between the two platforms.").

1. From Setup, in the Quick Find box, enter Employee User Settings, and then select **Employee User Settings**.
2. Provide values for Profile, Email Encoding, Domain Name, and Permission Set.
    
    Select a profile value based on the Customer Community Plus User license. Both Profile and Email Encoding are required fields.
3. In the User Provisioning section, under Create user Records for Employee Records, click **Run User Provisioning**.
4. To check the progress of the provisioning processes, click **View Processes**.
5. After initial user provisioning is complete, go to the User Creation and Data Synchronization section, and turn on Auto-create users to automatically create users for new employee entries in Salesforce.
    
    Don’t turn on Auto-create users until the initial user provisioning is completed.