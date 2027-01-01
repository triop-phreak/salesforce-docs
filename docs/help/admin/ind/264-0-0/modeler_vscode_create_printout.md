---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6004a316618f57b48b79f8c436a5343f13bafffa388634cdc893f4b48e1e0cec
title: PrintLayout V2 Structure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_create_printout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_create_printout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cb096c10bdc47e6bd2bfbfbb5eb4100f852d848a37e5b3223a274bd8bf612ff
description: You can easily create a contract by cloning a PrintLayout V2 contract and modifying it to suit your needs.
products:
  - Consumer Goods
release: "264"
---
# PrintLayout V2 Structure

You can easily create a contract by cloning a PrintLayout V2 contract and modifying it to suit your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

When you create a PrintLayout V2 contract from scratch, understand what each part does.

The root node of the contract, PrintLayout, has a unique name attribute. The supported elements in PrintLayout are Declarations, DocumentProperties, and ReportLayout.

## Declarations

Declarations specify the interface between the Process which calls the PDF Print and the PrintLayout contract. Use Declarations to declare:

- Data to be shown in the print layout. For example - specify a declaration for a business object in ReportLayouts.
- PNG and SVG images to be used in Reports.

## DocumentProperties

Define the document properties of the generated PDF by using literal values or by referencing the data in the Declaration section.

## ReportLayout

Define the overall look and feel of a report. The ReportLayout uses XHTML, so it’s easy to configure the desired look to the report.

- Customize the header, footer, page size, page layout, tables, heading levels, paragraph, and other properties that can be printed on the pages of a PDF document to match and align with your company branding.
- Use macros in XML attributes or as XML text nodes for more flexibility in the created output. You can chain multiple macros in a text node like in a paragraph, or add reference to labels and global labels.

The name attribute of a `ReportLayout` should match the folder name. For example: If `folderName` is `frameworkPrintoutV2`, then the `ReportLayout` name is `frameworkPrintoutV2`. You can extend the `ReportLayout` name by using `_someSuffix` to build custom adaptations of `frameworkPrintoutV2`.

## Macros

Use macros to bind dynamic values to the print layout. Macros perform data lookup on the referenced contract types, and filter and replace the relevant values for attributes or nodes in the PrintLayout V2 contracts. The print engine supports the use of macros to bind the referenced data to the labels and the bindings.

- value (within each node)
- value (within the correlation node)
- text
- src (within the img node)