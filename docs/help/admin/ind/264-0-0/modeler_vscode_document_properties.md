---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24962c77660d828c7324c3643ed717278be9770c6b9f6b8a21f0348a714477a2
title: Define Document Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_document_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_document_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fefe6040636b108138c97c6f3d4c04cb5b4cee178fc4b4f0f326d19bca46f80
description: Define the document properties of the generated PDF by using a literal value or a binding pointing to data in the declaration section.
products:
  - Consumer Goods
release: "264"
---
# Define Document Properties

Define the document properties of the generated PDF by using a literal value or a binding pointing to data in the declaration section.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The table lists the supported properties in DocumentProperties. All properties are optional.

  
| Property | Description | Data Type |
| --- | --- | --- |
| title | Title of the document | String |
| author | Name of the author | String |
| subject | Subject of the document | String |
| keywords | Keywords associated with the document | String |
| creator | Creator of the document | String |
| producer | Producer of the document | String |
| creationDate | Date the document was created | Numeric |
| modDate | Date the document was last modified | Numeric |

Sample code using a literal value:

```
<Declarations>
  <!-- left out as not relevant for this example -->
</Declarations>
<DocumentProperties>
  <Property key="title" value="A documentTitle"/>
</DocumentProperties>
```

Sample code using a binding pointing to data in the declaration section:

```
<Declarations>
  <DataDeclaration name="header" type="LuPrintPreviewHeader"></DataDeclaration>
</Declarations>
<DocumentProperties>
  <Property key="keywords" value="{{Declarations::header.keyword}}"/>
</DocumentProperties>
```