---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66634e71b377c354c735cee17ed848fcb6fbc65ffc4d9c9fee3018edc91253d6
title: Salesforce-Workday Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_salesforce_workday_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_salesforce_workday_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fa578efce23c5ba152d776f537c928873ab89bd3b5d6165c13b75801d94f17e
description: Integrate Salesforce with Workday to import employee data such as employee name, contact details, associated location, organization, and the reporting manager directly from Workday into Salesforce. Provision users by turning on the autocreate settings. All the employee records imported from Workday are saved in Salesforce, with contact information saved in Person Account and employee details saved in the Employee object. The locations and organizations from Workday are saved in the Locations and Internal Organization Units objects in Salesforce. The reporting manager information for an employee is saved in the Reports To field on the employee's Person Account.
products:
  - Service Cloud
release: "264"
---
# Salesforce-Workday Integration

Integrate Salesforce with Workday to import employee data such as employee name, contact details, associated location, organization, and the reporting manager directly from Workday into Salesforce. Provision users by turning on the autocreate settings. All the employee records imported from Workday are saved in Salesforce, with contact information saved in Person Account and employee details saved in the Employee object. The locations and organizations from Workday are saved in the Locations and Internal Organization Units objects in Salesforce. The reporting manager information for an employee is saved in the Reports To field on the employee's Person Account.

### Required Editions

The developer name of the Employee object is `Employee2`.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before you enable Salesforce-Workday integration, you must:

- [Enable access to MuleSoft Direct integrations](https://help.salesforce.com/s/articleView?id=ind.access_integrations.htm&type=5&language=en_US).
- [Enable person account](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US). Then, on the Person Accounts page, turn on Reports To field on Person Account.
- [Configure a connected app for the OAuth 2.0 client credentials flow](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_client_credentials_setup.htm&type=5&language=en_US).

- **[Import Employees from Workday](https://help.salesforce.com/s/articleView?id=service.es_import_employee_from_workday.htm&release=264.0.0&type=5)**  
    To import employee details from Workday to Salesforce, enable the integration feature to establish a connection between the two platforms.
- **[View Employee Records Imported from Workday](https://help.salesforce.com/s/articleView?id=service.es_view_imported_employee_records.htm&release=264.0.0&type=5)**  
    View the details of the employees, including their contact information and reporting manager, in Salesforce after you import them from Workday.
- **[Enable Expense Management App for Employees](https://help.salesforce.com/s/articleView?id=service.es_enable_expense_management.htm&release=264.0.0&type=5)**  
    To help your employees submit expense reports directly in Employee Portal by using the service process or Agentforce, enable the Workday Expense Management MuleSoft integration app in the org.
- **[Enable Leave Management for Employees](https://help.salesforce.com/s/articleView?id=service.es_enable_leave_management.htm&release=264.0.0&type=5)**  
    To help your employees submit leave requests and track leave balances directly in Employee Portal by using Agentforce or the service processes, enable the Absence Manager integration app in the org.
- **[Enable Payment Allocation Process for Employees](https://help.salesforce.com/s/articleView?id=service.es_enable_direct_deposit_payment_allocation.htm&release=264.0.0&type=5)**  
    Your employees can use the service process or Agentforce in Employee Portal to create and manage multiple direct deposit accounts, and split their salary between the accounts.
- **[Enable Profile Management for Employees](https://help.salesforce.com/s/articleView?id=service.es_enable_workday_profile_management.htm&release=264.0.0&type=5)**  
    To help employees update their profile details, such as name and contact information directly from Employee Portal by using the Agentforce or service process, enable the Employee Profile Update integration app in the org. The changes automatically syncs with Workday.
- **[Provision Users with Required Profiles and Auto-Create User Records](https://help.salesforce.com/s/articleView?id=service.es_provision_users_and_auto_create_user_records.htm&release=264.0.0&type=5)**  
    Bulk provision all imported employees by assigning them the required profiles and permissions. After you complete the initial provisioning process, automatically create user records for new employee entries in Salesforce without rerunning the provisioning.
- **[Sync Employee Profile by Status](https://help.salesforce.com/s/articleView?id=service.es_sync_workday_profile_status.htm&release=264.0.0&type=5)**  
    Enable the Employment Status Data Import app in your Salesforce org to sync the employee profile between Workday and Salesforce by employee status. Link Workday employee statuses with their corresponding Salesforce statuses to ensure accurate synchronization. The Employment Status Data Import app also updates other employee details from Workday, such as end date, reporting manager, and address changes, in their Salesforce profiles.