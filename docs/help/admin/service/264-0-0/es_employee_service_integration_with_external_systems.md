---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9a734af4cdb4153da5b372b5911318991abb6f01bde8382884b62d2c1687865
title: HR Service Integration with External Systems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_employee_service_integration_with_external_systems.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_employee_service_integration_with_external_systems.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddfca419a8302de42d3fc4905c318369859c14ef6bc54cc73158b31cbcfdb63c
description: Through MuleSoft Direct, HR Service integrates with external systems, such as human capital management systems, to read data and to create or update employee records. The integration eliminates manual record creation, improves the quality of data, and ensures the efficient delivery of HR services.
products:
  - Service Cloud
release: "264"
---
# HR Service Integration with External Systems

Through MuleSoft Direct, HR Service integrates with external systems, such as human capital management systems, to read data and to create or update employee records. The integration eliminates manual record creation, improves the quality of data, and ensures the efficient delivery of HR services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- **[Provision User Records for Custom Integrations](https://help.salesforce.com/s/articleView?id=service.hr_svc_pvsn_usr_rec_custm_integ.htm&release=264.0.0&type=5)**  
    Learn how to import employee data with a custom integration, configure user provisioning, and manage large datasets while avoiding duplicate records and platform limits.
- **[Salesforce-Workday Integration](https://help.salesforce.com/s/articleView?id=service.es_salesforce_workday_integration.htm&release=264.0.0&type=5)**  
    Integrate Salesforce with Workday to import employee data such as employee name, contact details, associated location, organization, and the reporting manager directly from Workday into Salesforce. Provision users by turning on the autocreate settings. All the employee records imported from Workday are saved in Salesforce, with contact information saved in Person Account and employee details saved in the Employee object. The locations and organizations from Workday are saved in the Locations and Internal Organization Units objects in Salesforce. The reporting manager information for an employee is saved in the Reports To field on the employee's Person Account.
- **[Salesforce-SAP SuccessFactors Integration](https://help.salesforce.com/s/articleView?id=service.hr_svc_salesforce_sapsf_integ.htm&release=264.0.0&type=5)**  
    Keep your employee data accurate and in sync between Salesforce and SAP SuccessFactors. With this integration, you can import employee records, including contact details and manager relationships, and automatically update profiles based on employment status changes. This integration ensures a single, consistent view of your workforce data, streamlining HR and service processes. All employee records are saved in Salesforce, with contact information in Person Accounts and employee details in the Employee object.
- **[HR Service Catalog Library](https://help.salesforce.com/s/articleView?id=service.hr_svc_catalog_lib.htm&release=264.0.0&type=5)**  
    Accelerate your time to value by providing your employees with a library of out of the box intake and fulfillment workflows for high demand HR needs. These preconfigured service templates cover common scenarios like payroll, leave requests, and benefits, allowing you to deploy professional self service experiences without designing processes from scratch. You can run these workflows as standalone processes for internal fulfillment or link them to third party HR systems using prebuilt connectors.
- **[HR Service Mule for Flow Connector Library](https://help.salesforce.com/s/articleView?id=service.hr_svc_cnctr_lib.htm&release=264.0.0&type=5)**  
    Review the Mule for Flow connectors available for HR Service to understand their supported triggers and actions.
- **[Synchronize User Data from Microsoft Entra ID to Salesforce](https://help.salesforce.com/s/articleView?id=service.hr_svc_msteams_sync_msentraidtosalesforce.htm&release=264.0.0&type=5)**  
    Synchronize employee information from directory providers such as Microsoft Entra ID with Salesforce to keep employee records current. Employee Sync uses a unique identifier mapping between Microsoft Entra ID and Salesforce to determine whether to create a new employee record or update an existing one during each sync cycle. The sync job runs automatically on the configured schedule, either at the default time or with a customer-defined CRON expression, and syncs new users and profile changes from Microsoft Entra ID. This automation helps ensure Salesforce reflects employee lifecycle changes, including when employees join, change roles, or leave.