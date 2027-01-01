---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9cedf07734c309f5e771b410c5460f850cf7f954242c1c6d8c5ca6b0a83b66d
title: Tips for Working with Text in Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/tips_for_using_text_formula_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.tips_for_using_text_formula_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3d0f351fb5bde297e995d3877afb66d3e0004f6f0e19e1228d6715dc963fc1c
description: Get tips for working with text in formulas. Find guidance on using quotation marks to insert or concatenate text, escaping special characters with backslashes, and more.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Tips for Working with Text in Formulas

Get tips for working with text in formulas. Find guidance on using quotation marks to insert or concatenate text, escaping special characters with backslashes, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

- To insert text in your formula field, surround the text with quotation marks. For example, to display “CASE: 123,” use this formula `"CASE: "& CaseNumber__c`.
- If a formula field is used in a Classic email template, surround empty spaces with quotation marks. Otherwise, use `BR()`. For example, use this formula for Classic email templates: `TEXT( Amount ) &“ ”& TEXT( CloseDate ) &“ ”& TEXT( CreatedDate )`
- Use the backslash (\\) character before a quote or backslash to insert it as a literal value in your output. For example, `"Trouble\\Case "Ticket": "` in your formula displays Trouble\\Case "Ticket": on detail pages.
- In Salesforce Classic, Knowledge articles show URLs from Formula (Text) fields as plain text. In Lightning Experience, Knowledge articles show such URLs as clickable links.
- Before using the HYPERLINK function, consider the differences between hyperlinks and custom links.
    - Hyperlink formula fields are just like other custom fields that you can show in list views and reports.
    - Custom links appear on detail pages in a predefined section; hyperlink formula fields can appear on a detail page wherever you specify.
    - Using custom links, you can specify display properties such as window position and opening in a separate popup position. Hyperlink formula fields open in a new browser window by default or you can specify a different target window or frame.
    - Your formulas can reference custom links. Before deleting a custom link, make sure that it’s not referenced in a formula field.
    - Hyperlink formula fields that contain relative URLs to Salesforce pages, such as `/rpt/reportwizard.jsp`, can be added to list views, reports, and related lists. However, use a complete URL, including the server name and `https://`, in your hyperlink formula before adding it to a search layout.

#### See Also

- [Tips for Building Formulas](https://help.salesforce.com/s/articleView?id=platform.tips_on_building_formulas.htm&release=264.0.0&type=5 "Extend your Salesforce data with powerful formula logic. Access a collection of tips for using specific data types in your formulas, including dates, numbers, text, picklists, and record types.")