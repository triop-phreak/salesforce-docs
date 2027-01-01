---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fbbbd3a09af2b37f2001066a26ea4d23f9298a6e9b79158ff27d9241584f855
title: Translation File IDs and Keys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/workbench_translation_file_keys.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.workbench_translation_file_keys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8700805ee247e17dad43e689997d768a3a6dd4ea6530c9c3d04981b3d6b0fdb9
description: Each translatable item has a unique identifier in the translation file. In .xlf files, it’s the id within a trans-unit tag. In .stf files, it’s the key. The structure of these identifiers differs for metadata and data translation files.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Translation File IDs and Keys

Each translatable item has a unique identifier in the translation file. In .xlf files, it’s the id within a trans-unit tag. In .stf files, it’s the key. The structure of these identifiers differs for metadata and data translation files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Metadata translation available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data translation available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data translation applies to: B2B Commerce</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Translation file keys and ids aren’t edited during translation. The text to be translated is in the translation file in the `source` tag for .xlf files or the label column for .stf files. For admins, knowing how the id or key work can help them understand how these identifiers are structured.

## Metadata Translation File IDs and Keys

All translatable metadata has a setup component. Depending on the setup component, the translatable metadata can have an object, aspect, custom report type entity, flow type, flow name, and flow component.

- Metadata label translation file IDs and keys follow the format: SetupComponentName.ObjectName.AspectName.
- Metadata label translation file IDs and keys for custom report types contain the report type entity in place of the object name. The format is: SetupComponentName.CustomReportEntityName.AspectName.
- Metadata translation file IDs and keys for flows can also contain the flow component, flow type, flow name, flow version, flow screen, or flow aspect. See Flow Identifiers in Translation Files for detailed examples.

This table provides examples of metadata translation IDs and keys.

 
| Translation Label or Text | id (in .xlf Files) or Key (in .stf Files) |
| --- | --- |
| Country “Spain” in address | `AddressCountry.ES` |
| “Billing” button or link on the Account object | `ButtonOrLink.Account.Billing` |
| Label of the “Active” field on the Account object | `CustomField.Account.Active.FieldLabel` |
| Description of the “Active” field on the Account object | `CustomField.Account.Active.Description.FieldLabel` |
| Help text of the “Active” field on the Account object | `CustomField.Account.Active.Description.HelpText` |
| “Low” picklist entry in the Customer Priority picklist on the Account object | `PicklistValue.Account.CustomerPriority.Low` |
| Description of the “East Accounts” Custom Report Type | `CustomReportType.East_Accounts.Description` |
| “Accounts” Custom Report Type Layout Section on the “Accounts” Custom Report Type | `CrtLayoutSection.Custom_Accounts_Reports_1` |
| Description of the “Goal Layout” Custom Report Type Layout on the “Goals” Custom Report Type | `LayoutSection.Goal.Goal Layout.Description_1` |
| “Survey Customers” flow name | `Flow.​Flow.​Survey_​customers.​FieldLabel` |
| “Customer Name” screen input field on version 2 of the “Survey Customer” flow | `Flow.​Flow.​Survey_​customers.​2.​Survey_​Customer.​Field.​Customer_​Name.​FieldLabel` |

## Data Translation File IDs and keys

If data translation is enabled in your Salesforce org, the record ID is used to identify the translatable text in an exported data translation file. Data translation IDs and keys follow the format ObjectName.recordUniqueIdentifier.FieldName.

This table provides examples of data translation IDs and keys.

 
| Translation Label or Text | id (in .xlf Files) or Key (in .stf Files) |
| --- | --- |
| Name of the product with record ID `01txx0000006yvEAAQ` | `Product2.01txx0000006yvEAAQ.Name` |
| Description of the product with record ID `01txx0000006yvEAAQ` | `Product2.01txx0000006yvEAAQ.Description` |
| Text stored in a custom “Discount Notes” field for the product record ID `01txx0000006yvEAAQ` | `Product2.01txx0000006yvEAAQ.Discount_Notes__c` |

#### See Also

- [Flow Components for Metadata Translation](https://help.salesforce.com/s/articleView?id=platform.workbench_flow_components.htm&release=264.0.0&type=5 "Flow components are the parts of a flow you can translate.")