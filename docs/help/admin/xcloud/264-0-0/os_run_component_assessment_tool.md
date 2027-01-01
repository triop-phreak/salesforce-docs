---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f08cfcbf9a745ec9113fb7495259f3b9dbbe0d42bbf0361f9ceae2e6b73b011
title: Run the Omnistudio Component Assessment Tool
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_run_component_assessment_tool.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_run_component_assessment_tool.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbaba7d5f10d3d6b2c5454ad496562220feb3af105da474e23e9782b11e7d939
description: Run the Omnistudio Component Assessment tool to find the Omniscripts, Integration Procedures, Flexcards, and Data Mappers that the strict security checks affect.
products:
  - Omnistudio
release: "264"
---
# Run the Omnistudio Component Assessment Tool

Run the Omnistudio Component Assessment tool to find the Omniscripts, Integration Procedures, Flexcards, and Data Mappers that the strict security checks affect.

Make sure that your user has a verified email address in the org. The report is emailed to that address.

The tool uses this command.

```
omnistudiocore.OmniStudioAccessGapReportController.generateReport(String componentType, List<String> recordIds);
```

 
| Parameter | Description |
| --- | --- |
| `componentType` | The type of component to scan: `'OS'` for Omniscripts, `'IP'` for Integration Procedures, `'FC'` for Flexcards, `'DR'` for Data Mappers, or `'ALL'`. |
| `recordIds` | To scan all records of the component type, enter `null`. To scan specific records, enter a list of record IDs. |

1. In the Developer Console, select **Debug** | **Open Execute Anonymous Window**.
    
    To use Salesforce CLI instead, save the command in a .apex file and run `sf apex run --file <file>.apex`.
2. Enter this command.
    
    ```
    omnistudiocore.OmniStudioAccessGapReportController.generateReport(String componentType, List<String> recordIds);
    ```
3. Click **Execute**.
    
    The report is emailed to you, which can take a few minutes.
4. If the request times out, run this command.
    
    ```
    omnistudiocore.OmniStudioAccessGapReportController.generateReportAsync(String componentType, List<String> recordIds);
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note This command creates a queueable job that assesses your components and emails the report.
5. Open the email with the report, or open the debug log to see each finding.

#### See Also

- [Omnistudio Component Assessment Report Results](https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_report_results.htm&release=264.0.0&type=5 "Learn what each column of the Omnistudio Component Assessment report means.")
- [Omnistudio Strict Security Checks](https://help.salesforce.com/s/articleView?id=xcloud.os_strict_security_checks.htm&release=264.0.0&type=5 "The Omnistudio strict security checks are part of the Runtime Strict Security setting. The setting is off by default in Winter '27 because these checks can change how existing Omnistudio components behave. In Spring '27, Salesforce enforces this setting.")
- [Turn On a Security Check for Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_turn_on_security_check.htm&release=264.0.0&type=5 "To turn on a security check that's off by default, create an Omni Interaction Configuration record for its setting.")