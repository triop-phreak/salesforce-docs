---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ab37bb771302ad2771a7b3009d478983d519a16d2d40fb296faa6a3d423c1b5
title: Explore MuleSoft Direct Integration Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/employee_services/guides/mulesoft-direct-integrations.md
canonical_url: https://developer.salesforce.com/docs/industries/employeeservice/guide/mulesoft-direct-integrations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed148d046466781f26794ddb91ab83d23989fce6f63515edb9383c848eb005a6
products:
  - Employee Service
---
# Explore MuleSoft Direct Integration Apps

Discover and deploy out-of-the-box Employee Service integrations right within Salesforce.

## Employee Service Sync From Workday

The MuleSoft Direct Employee Service Sync from Workday integration facilitates synchronization of employee data between the two systems. This integration ensures that employee information is up to date in Salesforce, while using Workday as the system of record for employee data.

This integration automates the one-way sync of employee data from Workday to Salesforce at scheduled intervals. This approach eliminates manual data entry, reduces errors, and ensures data consistency between HR systems (Workday) and operational systems (Salesforce).

- One-Way Sync: Employee data flows from Workday to Salesforce only. Salesforce doesn't push any changes back to Workday, maintaining Workday as the single source of truth.
- Scheduled Intervals: The sync occurs at predefined intervals (for example, daily or weekly), ensuring that any new hires, role changes, terminations, or updates in Workday are reflected in Salesforce quickly.

The integration typically includes these employee attributes:

- Basic Information: First name, last name, employee ID, date of birth, and so on.
- Work Information: Job title, department, manager, and start date
- Contact Information: Email, phone number, and address
- Employment Status: Active, terminated, on leave, and so on.

These fields can be expanded based on business needs and customization requirements.

Employee Service Sync app is the aggregation of these two apps:

- `get_workday_workers`: This parent app retrieves worker data from Workday and sends it to Anypoint MQ.
- `worker_sf_integ`: This app is the dependent app for `get_workday_workers`. It polls Anypoint MQ for messages from the previous app and then pushes the data of the workday worker into the Salesforce ecosystem.

## Employment Status Data Import

Enable the Employment Status Data Import app in your Salesforce org to sync the employee profile between Workday and Salesforce by employee status. Link Workday employee statuses with their corresponding Salesforce statuses for accurate synchronization. The Employee Status Data Import app also updates other employee details from Workday, such as end date, reporting manager, and address changes in their Salesforce profiles.

## Absence Manager

Enable the Absence Manager integration app in the org so that the employees can submit leave requests and track leave balances directly in Employee Portal by using the service process or Agentforce.

For more information, see [Absence Manager](https://anypoint.mulesoft.com/exchange/org.mule.examples/absence_management_api/minor/1.4/pages/home/).
