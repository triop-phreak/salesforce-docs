---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11081f76b6965b53ea5071da5dede170aa102dcf9f3d51ce38d336f522e829c7
title: Bulk Macros
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/macros_def_bulk_macros.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.macros_def_bulk_macros.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26ecb0f8fe20b15f0707d44a06aaa666605f46c4fc03eba31036d85786197f3a
description: A bulk macro is a macro that runs on multiple records at the same time. Bulk macros let support reps quickly address spikes in customer cases involving the same issue. Macros must meet certain criteria to run as bulk macros.
products:
  - Service Cloud
release: "264"
---
# Bulk Macros

A bulk macro is a macro that runs on multiple records at the same time. Bulk macros let support reps quickly address spikes in customer cases involving the same issue. Macros must meet certain criteria to run as bulk macros.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Bulk macros are supported in:

- Email Publisher in Case Feed on the Salesforce Console for Service
- All Quick Actions except for Social Quick Actions

Bulk macros aren't supported in:

- Salesforce Knowledge actions
- Experience Cloud actions
- Social post actions
- Email templates, attachments, and merge fields in Lightning Experience
- “Add” and “Insert” instructions (such as the Add to Subject instruction, Add Logic, or the Insert into HTML Body instruction for the Email Publisher)
- “Close Tab” instruction

If the bulk macro interacts with the Email Publisher, it can contain only use one Email Publisher action. Bulk Macros run only from the case record home page and list view for SendEmail type quick actions, and don't run at all on a split list view. Bulk macros are restricted to 200 cases when run from the list view.

If a quick action targeted by the bulk macro contains a read-only field, the macro fails. This failure occurs even if none of the instructions target the read-only field.

A bulk macro must contain at least one Submit Action instruction.

Bulk macros aren’t supported for Date fields set to a relative date.

- **[Create a Bulk Macro](https://help.salesforce.com/s/articleView?id=service.macros_create_bulk.htm&release=264.0.0&type=5)**  
    This example shows you how to create a bulk macro that sends an email to the contact person for the selected customer cases.
- **[Tips for Creating Bulk Macros](https://help.salesforce.com/s/articleView?id=service.macros_tips_for_bulk_macros.htm&release=264.0.0&type=5)**  
    The key to successfully using bulk macros is to select the right records to run the macro on. Support reps can filter the list views to identify which records to select.
- **[Run a Bulk Macro on Multiple Records](https://help.salesforce.com/s/articleView?id=service.macros_run_bulk.htm&release=264.0.0&type=5)**  
    You can run a bulk macro on only one record at a time, or you can run it on multiple records at the same time. Use bulk macros to quickly address similar customer cases or records.