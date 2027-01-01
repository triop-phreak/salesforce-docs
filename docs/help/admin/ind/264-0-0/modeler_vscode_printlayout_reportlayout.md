---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0df028a642767c499d38062176fd145836c88b08230c3b85dad2ccdb9c96b373
title: Design Document Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_printlayout_reportlayout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlayout_reportlayout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb525a162426fc5e89f9a02aafefa5e49f148b8d4ffc750981e95463e42bf300
description: Define the header, footer, page numbers, page layout, and other properties that can be printed on the pages of a PDF document.
products:
  - Consumer Goods
release: "264"
---
# Design Document Layout

Define the header, footer, page numbers, page layout, and other properties that can be printed on the pages of a PDF document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## ReportLayout

The attributes supported by the `ReportLayout` element are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37560e66">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37560e69">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37560e72">Values/Pattern</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37560e75">Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d37560e66 ">pageSize</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37560e69 ">
              <p>Defines the page layout of the document, which is case-sensitive. The default
                value is A4. The other supported page layouts are A5, EXECUTIVE, FOLIO, LEGAL,
                LETTER, TABLOID. </p>
              <p style="margin-bottom:0;">Specify pageSize with an array of width and height in points (1
                inch = 72 points) in this format pageSize="[&lt;<var>width</var>&gt;,
                &lt;<var>height</var>&gt;]". Specify height value in integer or
                <code>auto</code>. For example, in <code>pageSize="[216,
                  auto]"</code>
              </p>
            </td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d37560e72 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d37560e75 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d37560e66 ">pageMargins</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37560e69 ">
              <p>Defines the page margin for the document in one of the following formats. The
                default value is [40, 60, 40, 60]. </p>
              <ul>
                <li>[left, top, right, bottom]</li>

                <li>[horizontal, vertical]</li>

              </ul>
            </td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d37560e72 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d37560e75 ">No</td>

          </tr>
        </tbody>
      </table>

The `ReportLayout` element supports these child elements:

- table
- img
- p
- header
- footer
- h1
- h2
- styles

Use the `styles` node to change default formatting. The style you create for an elements will apply to all occurances of that element in your print layout. You can set the style name to paragraph, tableBody, tableHeader, heading1, and heading2. You may also choose to specify attributes such as font size, margin, bold, and italics. The styles node configuration doesn't work with 3" Bluetooth thermal printers.

## Sample Code

This sample layout for a report includes a header with an image and a table, main title Order Confirmation, a styled subheading for Reference, and a bold paragraph with a default subtext.

```
<ReportLayout>
    <header>
      <img src="{{Declarations::myImageName}}" width="10" />
      <table name="headerTable">
        <thead>
          <tr>
            <th width="auto">{{Declarations::header.printType}}</th>
            <th width="auto">{{Declarations::header.text}}</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    </header>
    <h1>Order Confirmation</h1>
    <h2 alignment="left" bold="true" italics="true"> Reference </h2>
    <p bold="true">{{Labels::subtext; defaultLabel=This is the subtext2}}</p>
```

This sample ‌layout for a report sets the margins and page size, and sets different styles for paragraphs, table bodies, table headers, and headings. It also sets font sizes, and bold and italic formatting.

```
<ReportLayout pageMargins="[40,40,40,40]" pageSize="[216, auto]">
         <styles>
            <style name="paragraph" fontSize="16" bold="true"/>
            <style name="tableBody" margin="[0,2,0,2]" italics="true"/>
            <style name="tableHeader" fontSize="18" bold="false"/>
            <style name="heading1" fontSize="30" italics="true" bold="false"/>
            <style name="heading2" fontSize="25"/>
         </styles>
```

- **[Table Header](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlv2_th.htm&release=264.0.0&type=5)**  
    Define a header cell in the table.
- **[Table Cell](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlv2_td.htm&release=264.0.0&type=5)**  
    Define a standard cell for data in a table. Adjust the settings to stretch the cell horizontally across columns or vertically across rows to customize your layout.
- **[Headings (H1, H2)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlv2_h1h2.htm&release=264.0.0&type=5)**  
    The `h1` element creates a main heading and the `h2` element creates a sub-heading for a document.
- **[Textual Data](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlv2_text.htm&release=264.0.0&type=5)**  
    Define labels, data, or any sequence of terms that belong to a document. This element does not contain any attribute or child element. It supports the macros feature.
- **[Paragraph](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlv2_p.htm&release=264.0.0&type=5)**  
    The `p` element creates a paragraph in the document.
- **[Add Header, Footer, and Page Number to PDF](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlv2_header_footer_pagenumber.htm&release=264.0.0&type=5)**  
    Define headers, footers, and page numbers to enhance readability and organization of your PDF documents.
- **[Sample Report Layout](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlayoutv2_sample_reportlayout.htm&release=264.0.0&type=5)**  
    The Order Confirmation PDF layout is designed as a structured, multi-section document.