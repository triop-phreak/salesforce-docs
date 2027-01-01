---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 291f7c360dd15867583c5b4152d35f9396a361ad6b5a2959ae647cf57707db8b
title: Service Creation Errors and Warnings - RaaS for Workday
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_workday_errors_service_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_workday_errors_service_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff1aa384c85dba23fe6a0881c7b892eed42f25ae1615678e9e23ec5f8b1df773
description: Check out error and warning messages, reasons, and solutions for Restore as a Service (RaaS) service creation issues.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Service Creation Errors and Warnings - RaaS for Workday

Check out error and warning messages, reasons, and solutions for Restore as a Service (RaaS) service creation issues.

## Error Message 404: Authentication Failed - Report Not Found

We were unable to validate and add the service. It could be due to an incorrect Repository Name or an invalid RaaS User provided. Please enter the appropriate Repository Name or RaaS User and try again.

Reason: If the entered Report Name or RaaS User is incorrect, report validation fails.

Solution:

1. Search for the existing Report Repository in the global search. Select the report to view the report name from the Report Definition. Copy and paste the report name into the extraction screen during service creation.
2. Search for the existing Report Repository definition in the global search. In the report definition, navigate to the “Share” tab to fetch the Report Owner Name \[name or string before backward slash(/) for Worker Accounts\]. Copy and paste the selected name into the extraction screen during service creation.

## Error Message 404: Authentication Failed - Column(s) Missing in the Report Repository

We were unable to validate and add the service. It could be due to the column(s) missing in the report or mismatch of the column name with it’s Column Heading Override XML Alias. Please include or add the necessary columns of the report and try again.

Reason: If any required columns \[“Data\_Source”, ”workdayID”, ”Created\_On”, ”Report\_Type”, ”Report\_Owner”, ”Business\_Object”, ”Custom\_Report”, ”Enable\_As\_Web\_Service”\] are missing in the Report Definition, or the column name is not synced with the Column Heading Override XML Alias, report authentication fails.

Solution: Search for the existing Report Repository in the global search. Click on the View Report Definition to access “Custom Report & Edit” to match the Column(s) and it’s Column Heading Override XML Alias.

Follow the Getting Started with Recover for Workday (br\_workday\_guidelines\_custom\_reports) to locate the missing report columns.