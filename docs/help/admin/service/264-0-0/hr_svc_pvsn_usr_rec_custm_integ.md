---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69503d78ebb97089caeb081e1eaff7db24b3f26990f70226643f5feba198f0ea
title: Provision User Records for Custom Integrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_pvsn_usr_rec_custm_integ.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_pvsn_usr_rec_custm_integ.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e53731df1eeef568c84d93d2823306ec0314dd77f9275926db465bf018026552
description: Learn how to import employee data with a custom integration, configure user provisioning, and manage large datasets while avoiding duplicate records and platform limits.
products:
  - Service Cloud
release: "264"
---
# Provision User Records for Custom Integrations

Learn how to import employee data with a custom integration, configure user provisioning, and manage large datasets while avoiding duplicate records and platform limits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

The following table shows who is responsible for each step in the process.

User Provisioning Workflow Roles   
| **Action** | **Performed By** | **What to Do** |
| --- | --- | --- |
| Import Your Data | Developer | Build the ingestion workflow and import data in this order: Person Account → Contact → Employee2. |
| Configure Employee User Settings | Admin | Set default profiles, email encoding, employee status, and permission sets. |
| Manage Large Datasets | Admin and Developer | Coordinate bulk imports and background provisioning for 2,000+ records. |
| Monitor the Provisioning Process | Admin | Review provisioning jobs and resolve failed records. |

## How to Import Your Data

The Employee2 object requires programmatic insertion through APIs or Apex. Work with your developer to ensure your custom workflow follows this specific order:

1. Create Person Accounts: First, upload your employee data as Person Accounts. This automatically creates a linked Contact record.
2. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note Data Import Wizard doesn’t support Employee2. Employee records must be created programmatically using APIs or Apex.
    
    Create Employee Records: Use Apex or Salesforce APIs through your custom integration to create employee records, and link each record to the contact created in the previous step.
3. User Provisioning: Once records are uploaded, the system links or creates User records based on your Employee User Settings.

## Configure Employee User Settings

Define the default values that the system applies to all new users before the integration begins.

1. From Setup, enter Employee User Settings in the Quick Find box and select **Employee User Settings**.
2. Set the following mandatory fields:
    
    - Profile: Select the default profile for new users.
    - Email Encoding: Select the email encoding (for example, UTF-8).
    - Employee Status: Select the status that triggers user provisioning.
    - Permission Set: (Mandatory for Unified Employees) Select the permission set to be assigned.
3. In the User Provisioning section, click **Run User Provisioning**.
4. Click **Run** in the confirmation window.
5. When Employee records are created or updated to the provisioning status, Salesforce automatically runs the user provisioning job. To manually run provisioning again (for example, to retry failed records):
    1. In the User Provisioning section, click **Run User Provisioning**.
    2. In the confirmation window, click **Run**.

## Manage Large Datasets

For organizations with many employees, using the list view to sync records is inefficient because of the 200-item selection limit. Additionally, automatic user creation is limited to 2,000 records per transaction.

In these cases, use the background user provisioning process. After your custom workflow bulk-imports employee data through the API, click Run User Provisioning in Employee User Settings. This ensures Salesforce processes any remaining records in the background without hitting platform limits.

## Monitor the Provisioning Process

Track the progress of user creation whether it was triggered through the API or the manual Run User Provisioning button. The user provisioning process can take some time depending on the number of unprovisioned employee records. You’re free to move on to other tasks while waiting for the process to finish.

To check the status, click **View Processes** in the Employee User Settings. You can monitor active progress or review finished processes to see success counts. If errors occur, the log provides direct links to the affected employee records for troubleshooting.