---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5624dbc975c8bf190e93f3ff489ed1e355c78d3b3c7389b8c20afce95581080d
title: Download Automation History as CSV File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_automation_history_health.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_automation_history_health.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb041d8f290581952b45791d6049a978753c77d347f8da35a581edb950055a14
description: Evaluate your automations over time by downloading your automation history as a CSV file. Improve automation health by reviewing each automation’s success rate and identifying automations with high skip or error counts.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Download Automation History as CSV File

Evaluate your automations over time by downloading your automation history as a CSV file. Improve automation health by reviewing each automation’s success rate and identifying automations with high skip or error counts.

The CSV file lists automations that have run in the past 12 months. Automations that support Einstein, Intelligence Reports, and Data 360 are labeled as system automations but aren’t included. Individually run activities are also not included.

## Download Automation History Details

Evaluate your automations over time by downloading your automation history as a CSV file. Automation history details are updated daily.

This report is available to the MC Administrator role. To make this report available to another role, grant the Automation Studio | General | Access permission in all business units in the tenant.

1. From your top-level Enterprise 2.0 account, click the dropdown icon next to your name.
2. Click **Setup**, and then click **Setup Home**.
3. In the Metrics section, under Automations, click **Download Automation History**.
    
    A CSV file downloads to your computer.

## Automation History Fields

These fields are included for each automation in the automation history CSV file.

 
| Field | Description |
| --- | --- |
| EID | The tenant’s EnterpriseID. |
| MID | The MemberID where the automation is located. |
| BusinessUnitName | The name of the MemberID where the automation is located. |
| AutomationName | The name of the automation. |
| AutomationCustomerKey | The API key for the automation. |
| Type | The automation type. Custom indicates that a user created the automation. System indicates that the system generated the automation. System automations aren't counted toward the maximum number of automations for your account. |
| StartSource | The type of automation: scheduled, triggered, or automation triggered. |
| CreatedDate | The date that the automation was created. |
| ScheduledFrequency | How often the automation is set to run and when it expires. |
| LastRunTime | The last date and time that the automation ran. |
| 30DaySuccessRate | The automation’s success rate over the past 30 days based on this calculation: CompletionCount / (CompletionCount + ErrorCount). |
| 30DayCompletionCount | The number of times that the automation finished without an error over the past 30 days. A stopped automation is considered completed. |
| 30DayErrorCount | The number of times that the automation had errors over the past 30 days. |
| 30DaySkipCount | The number of times that the automation was skipped over the past 30 days. Skipped automations aren’t included in the total run count or the success rate calculation. |
| 30DayRunCount | The number of times that the automation ran over the past 30 days. This count includes completions and errors but not skips. |
| 12MonthRunCount | The number of times that the automation ran over the past 12 months. This count includes completions and errors but not skips. |
| FolderPath | The automation’s folder path. |