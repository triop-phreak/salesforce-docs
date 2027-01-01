---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07a514e3c942bcbd48371cb84a6c872f0360e6016fe4073a15f82a5b4f8112f5
title: Headings (H1, H2)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_printlv2_h1h2.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlv2_h1h2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcb5dff9c9817e366c8792748e9210be3dd048b4eefca567ba37e6a83b95a515
description: The h1 element creates a main heading and the h2 element creates a sub-heading for a document.
products:
  - Consumer Goods
release: "264"
---
# Headings (H1, H2)

The `h1` element creates a main heading and the `h2` element creates a sub-heading for a document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

These attributes are supported by the `h1` and `h2` elements:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76610e79">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76610e82">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76610e85">Values / Pattern</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76610e88">Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d76610e79 ">bold</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76610e82 ">Displays the selected text in <strong>bold</strong> face.</td>

            <td data-label="Values / Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d76610e85 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d76610e88 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d76610e79 ">italics</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76610e82 ">Displays the selected text in <em>italic</em> face.</td>

            <td data-label="Values / Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d76610e85 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d76610e88 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d76610e79 ">alignment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76610e82 ">
              <p>Aligns the selected text to the left, or to the right, or to the center. This
                attribute can have the following values:</p>
              <ul>
                <li>left</li>

                <li>right</li>

                <li>center</li>

              </ul>
            </td>

            <td data-label="Values / Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d76610e85 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d76610e88 ">No</td>

          </tr>
        </tbody>
      </table>

The `h1` and `h2` elements can contain a child element, `text`.

## Sample Code

```
<!-- left out details for brevity -->
    <h1 alignment="left" bold="true">Order Confirmation</h1>
    <h2 alignment="left" bold="false"> Order Details</h2> 
```