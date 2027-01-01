---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d04a455fe71988661a21fead59eba1c9bdd544841b025c551ecc4c5c5bfed397
title: Customizing Case Fields and Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cases_field_customization.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cases_field_customization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01a8e77b22fb9dfbbbdeb720fdc0299fc582c470bb1582e87e24fa2e0db35f22
description: To tailor case management to your business's needs, customize or create case fields and design one or more case page layouts. Fields control which information your support team captures on a case, while page layouts controls the contents and outline of a case being viewed by a service rep.
products:
  - Service Cloud
release: "264"
---
# Customizing Case Fields and Page Layouts

To tailor case management to your business's needs, customize or create case fields and design one or more case page layouts. Fields control which information your support team captures on a case, while page layouts controls the contents and outline of a case being viewed by a service rep.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Customizing Case Fields

Before making changes to standard case fields, consider:

- Do you need additional picklist values? Review the default values for standard picklist fields, especially the "Status" field, to ensure they align with your organization's workflows. Identify any additional picklist values needed for these standard fields.
- Do you need additional case fields? Determine what extra case information you need to track, if any. Create a list of all required custom fields, including their data types.

Create and edit case fields and field values in Object Manager. Click the Case object and go to the Fields & Relationships section.

## Tracking Field History

You can track changes on up to 20 standard and custom fields in the Case History related list. The Case History related list shows the changes made to tracked fields, including the date, time, nature of the change, and who made the change.

History data doesn’t count against your org’s storage limit. Multi-select picklist fields and long text area fields are tracked as edited, but their old and new values aren’t recorded.

Edit field history tracking in Object Manager. Click the Case object, go to the Fields & Relationships section, and click **Set History Tracking**.

## Customizing Case Contact Roles

To associate multiple contacts with a case, add or edit picklist values for the Contact Role field. Manage these picklist values in Setup on the Contact Roles on Cases page. Then, add the Contact Roles related list to your case page layout.

## Customizing Case Page Layouts

For cases, you can customize the case detail page and the close case page. Users see the case detail page when they view a specific case, and the case close page when they click **Close Case** from the case detail page. You can also create Lightning record pages for cases and assign them to specific roles.

When designing your case page layouts to meet your business’s needs, we recommend:

- Make a list of the fields that should be visible.
- Make a list of the fields that should be editable.
- Make a list of the fields that should be required.
- Make a list of the related lists that you want on each page layout.
- Make a list of the custom links that you want on the case page layout.

Manage case page layouts in the Object Manager in Setup. Click the Case object, then click **Case Page Layouts**, **Case Close Page Layouts**, or **Lightning Record Pages**.

#### See Also

- [Case Fields](https://help.salesforce.com/s/articleView?id=service.cases_fields.htm&release=264.0.0&type=5 "Case records contain information about the case progress and its associated records.")
- [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&language=en_US)
- [Field History Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_field_history_tracking.htm&type=5&language=en_US)
- [Considerations for Using Contact Roles](https://help.salesforce.com/s/articleView?id=sales.contactroles.htm&language=en_US)