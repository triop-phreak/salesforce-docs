---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f358f2dcc7f6b137d4c9d99ca9c78d4b9d836ed5d3d86fb12b965531625e2b6a
title: Add Header, Footer, and Page Number to PDF
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_printlv2_header_footer_pagenumber.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlv2_header_footer_pagenumber.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6fa9d6975c0430285c556c3c29ed75267892a05ab593849f48cdfff1d5f9e25
description: Define headers, footers, and page numbers to enhance readability and organization of your PDF documents.
products:
  - Consumer Goods
release: "264"
---
# Add Header, Footer, and Page Number to PDF

Define headers, footers, and page numbers to enhance readability and organization of your PDF documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Header and Footer

Use `header` and `footer` tags to add a header in the top margin or a footer in the bottom margin of all the pages in a document. `header` supports `table` and `img` as child elements. `footer` supports `table` as the child element. If the height of the page header or footer exceeds 3 text lines, the additional text is clipped.

```
<!-- left out details for brevity -->
    <header>        
      <table name="headerTable">
        <thead>
          <tr>
            <th width="150" alignment="right">{{Declarations::orderer.address}} {{Declarations::orderer.zip}} {{Declarations::orderer.city}}</th>
          </tr>
        </thead>
        <tbody />
      </table>
    </header>
```

```
<!-- left out details for brevity -->
    <footer>
      <table name="footerTable">
        <thead>
          <tr>
            <th width="150" alignment="center">© 2020 Salesforce</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td width="150" alignment="center">All rights reserved. </td>
          </tr>
        </tbody>
      </table>
    </footer>
```

## Page Number

Append page numbers on each page of a document by using the `pageNumber` element in the header or footer area . It doesn't support any attribute or child element.

```
<footer>
            <table name="table3">
                <thead>
                    <tr>
                        <th width="*" alignment="left">All rights reserved. some more footer text</th>
                        <th width="auto" alignment="right"></th>
                        <th width="100"></th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td></td>
                        <td><pageNumber/></td>
                        <td></td>
                    </tr>
                </tbody>
            </table>
        </footer>
```