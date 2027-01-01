---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1a57cc8550e4a2670738dedac847ea0ad9b4c3d1220051532f84a76c30843ba
title: Migrate Case Description Field Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cases_migrate_case_description_field_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cases_migrate_case_description_field_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a6033af594f0210b4b5d4c82839956e2bfd46abf15c5e5e7a9f898ae976e70f
description: When the RTA field is active, your historical data still lives in the old plain text field. To give your support reps a single, unified view of the case record, write the code for and run a migration job.
products:
  - Service Cloud
release: "264"
---
# Migrate Case Description Field Values

When the RTA field is active, your historical data still lives in the old plain text field. To give your support reps a single, unified view of the case record, write the code for and run a migration job.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Migrate Case Description Data to Rich Text

When the RTA field is active, your historical data still lives in the old plain text field. To give your support reps a single, unified view of the case record, write the code for and run a migration job.

1. You can migrate using either [Apex batchable](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_batch_interface.htm) framework or [Data Loader](https://developer.salesforce.com/tools/data-loader).
2. Migration involves client-side extraction, transformation for HTML escaping and newline conversion, and uploading to the new field.

## Limitations for RTA for Case Description

1. You can't copy and paste images across Salesforce orgs.
2. Because the rich text description for cases is a rich text area field, standard rich text limitations apply. You can't use it in WHERE clauses, SOQL aggregates (COUNT), or as a filter in reports or list views, and you can't reference it in formula fields or report formulas.
3. Case assignment rules, escalation rules, auto-response rules, and quick text merge fields use sanitized HTML, which removes tags.
4. In the rich text editor for case descriptions, URL-based images render only if they're from Trusted URLs.
5. You can't render rich text in the printable view in related cases.
6. You can't use the rich text field in standard reports. Instead, create a report based on a custom report type that includes the field.
7. Web-to-Case doesn't support the rich text field. It still writes to the plain text field.
8. Case Classification doesn't support the rich text field.
9. Data Cloud and features that rely on Data Cloud don't support the rich text field.
10. The contact support form in Lightning Web Runtime sites doesn't support the rich text field.