---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa7dd5abcd4b611bc57888b7a02a81eef0e789e10640d7afa8f9a670a4b689ad
title: Run the Component Assessment Tool in Omnistudio for Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_run_component_assessment_tool_managed_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_run_component_assessment_tool_managed_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d01e1c7bd5c41a0e660ac3745e14a9f697cda116001a74a2b413fb55533de4f4
description: Run the Omnistudio Component Assessment tool to find the Omniscripts, Integration Procedures, Flexcards, and Data Mappers that the strict security checks affect.
products:
  - Omnistudio
release: "264"
---
# Run the Component Assessment Tool in Omnistudio for Managed Packages

Run the Omnistudio Component Assessment tool to find the Omniscripts, Integration Procedures, Flexcards, and Data Mappers that the strict security checks affect.

Make sure that your user has a verified email address in the org. The report is emailed to that address.

The tool uses this command.

```
omnistudiocore.PkgAccessGapReportController.generateReport(String namespace, Boolean isCustomDataModel, String componentType, List<String> recordIds);
```

 
| Parameter | Description |
| --- | --- |
| `isCustomDataModel` | If your org uses a custom data model to store Omnistudio definitions, pass this parameter as `true`. If your org uses a standard data model to store Omnistudio definitions, pass this parameter as `false`. See [Does Your Org Use Custom or Standard Objects? (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_does_your_org_use_custom_or_standard_objects.htm&release=264.0.0&type=5 "For the managed package runtime, to determine whether your org uses Omnistudio standard objects or Omnistudio for Managed Packages custom objects, go to Setup and find Omni Interaction Configuration."). |
| `namespace` | If your org uses a standard data model to store Omnistudio definitions, pass this parameter as `null`. If your org uses a custom data model to store Omnistudio definitions, pass the namespace of the installed package, such as `'vlocity_ins'` or `'vlocity_cmt'`. |
| `componentType` | The type of component to scan: `'OS'` for Omniscripts, `'IP'` for Integration Procedures, `'FC'` for Flexcards, or `'ALL'` to scan all components. |
| `recordIds` | To scan all records of the component type, enter `null`. To scan specific records, enter a list of record IDs. |

1. In the Developer Console, select **Debug** | **Open Execute Anonymous Window**.
    
    To use Salesforce CLI instead, save the command in a .apex file and run `sf apex run --file <file>.apex`.
2. Enter the command for your package and data model.
    
    For example, to scan only two Flexcards on the custom data model:
    
    ```
    omnistudiocore.PkgAccessGapReportController.generateReport('vlocity_ins', true, 'FC', new List<String>{'<record ID>', '<record ID>'});
    ```
3. Click **Execute**.
    
    The report is emailed to you, which can take a few minutes.
4. If the request times out, run this command.
    
    ```
    omnistudiocore.PkgAccessGapReportController.generateReportAsync('vlocity_ins', true, 'FC', new List<String>{'<record ID>', '<record ID>'});
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note This command creates a queueable job that assesses your components and emails the report.
5. Open the email with the report, or open the debug log to see each finding.

#### See Also

- [Component Assessment Report Results for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_report_results_managed_package.htm&release=264.0.0&type=5 "Learn what each column of the Omnistudio Component Assessment report means.")
- [Strict Security Checks for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_strict_security_checks_managed_package.htm&release=264.0.0&type=5 "The Omnistudio strict security checks are part of the Runtime Strict Security setting. Runtime Strict Security checks apply to both the runtime and the Omnistudio designers.")
- [Turn On a Security Check for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_turn_on_security_check_managed_package.htm&release=264.0.0&type=5 "Where you set a flag depends on whether your org has an Omnistudio license and whether it uses the custom data model or the standard data model.")