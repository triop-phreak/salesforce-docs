---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0084dc745d7b0eb546c1934997e46897d34007b47d68bd93db1b27407ad8ccd1
title: Property & Casualty Application Naming and Numbering Conventions Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_p_and_c_app_naming_and_numbering_conventionsreference_509172.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_p_and_c_app_naming_and_numbering_conventionsreference_509172.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7016434dc8f6aa7f6826b4327d6a9dd98ad7b8a99a4736e630535540e11230ed
description: We've created product models, rating procedures, and business processes for you in this Application.
products:
  - Insurance
release: "264"
---
# Property & Casualty Application Naming and Numbering Conventions Reference

We've created product models, rating procedures, and business processes for you in this Application.

Once you've got your own spin, you're free to extend what we've created, and create your own components and processes.

To make your extensions and additions work best with this Application, follow the naming and numbering conventions described below.

## Abbreviations

These abbreviations are used in some naming conventions to group items within a product line. Note that the Type field will be used on the product object for product lines.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

We use the **Type** field on the Product object for product lines.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296094e60">
              <p style="margin-bottom:0;">Product Line</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296094e66">
              <p style="margin-bottom:0;">Abbreviation</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e60 ">
              <p style="margin-bottom:0;">All product lines</p>
            </td>

            <td data-label="Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e66 ">
              <p style="margin-bottom:0;">
                <code>ins</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e60 ">
              <p style="margin-bottom:0;">Auto</p>
            </td>

            <td data-label="Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e66 ">
              <p style="margin-bottom:0;">
                <code>auto</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e60 ">
              <p style="margin-bottom:0;">Business Owners Policy</p>
            </td>

            <td data-label="Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e66 ">
              <p style="margin-bottom:0;">
                <code>bop</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e60 ">
              <p style="margin-bottom:0;">Life and Annuities</p>
            </td>

            <td data-label="Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e66 ">
              <p style="margin-bottom:0;">
                <code>life</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e60 ">
              <p style="margin-bottom:0;">Property</p>
            </td>

            <td data-label="Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e66 ">
              <p style="margin-bottom:0;">
                <code>prop</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e60 ">
              <p style="margin-bottom:0;">Watercraft</p>
            </td>

            <td data-label="Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e66 ">
              <p style="margin-bottom:0;">
                <code>wi</code>
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296094e198">
              <p style="margin-bottom:0;">Application Area</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296094e204">
              <p style="margin-bottom:0;">Abbreviation</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Application Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e198 ">
              <p style="margin-bottom:0;">Console</p>
            </td>

            <td data-label="Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e204 ">
              <p style="margin-bottom:0;">
                <code>cnsl</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Application Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e198 ">
              <p style="margin-bottom:0;">Portal</p>
            </td>

            <td data-label="Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e204 ">
              <p style="margin-bottom:0;">
                <code>port</code>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Attribute Categories

Attribute categories are grouped in sequence spaces to prevent clashing. If you create your own, you'll be more successful if you follow the patterns we've established.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Many Insurance UIs display attribute categories and use the sequencing for UI ordering.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296094e282">
              <p style="margin-bottom:0;">Sequence Space</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296094e288">
              <p style="margin-bottom:0;">Product Line</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296094e294">
              <p style="margin-bottom:0;">Attribute Category</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296094e300">
              <p style="margin-bottom:0;">Sequence Number</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296094e306">
              <p style="margin-bottom:0;">Attribute Abbreviation</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296094e313">
              <p style="margin-bottom:0;">Comments</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Sequence Space" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e282 ">
              <p style="margin-bottom:0;">0-99</p>
            </td>

            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e288 ">

            </td>

            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e294 ">

            </td>

            <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e300 ">

            </td>

            <td data-label="Attribute Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e306 ">

            </td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e313 ">
              <p style="margin-bottom:0;">Reserved for your use</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sequence Space" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e282 ">
              <p style="margin-bottom:0;">100-199</p>
            </td>

            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e288 ">
              <p style="margin-bottom:0;">Watercraft</p>
            </td>

            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e294 ">

            </td>

            <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e300 ">

            </td>

            <td data-label="Attribute Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e306 ">

            </td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e313 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Sequence Space" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e282 ">

            </td>

            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e288 ">

            </td>

            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e294 ">
              <p style="margin-bottom:0;">Marine vessel</p>
            </td>

            <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e300 ">
              <p style="margin-bottom:0;">110</p>
            </td>

            <td data-label="Attribute Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e306 ">
              <p style="margin-bottom:0;">mv</p>
            </td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e313 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Sequence Space" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e282 ">

            </td>

            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e288 ">

            </td>

            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e294 ">
              <p style="margin-bottom:0;">Marine operator</p>
            </td>

            <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e300 ">
              <p style="margin-bottom:0;">120</p>
            </td>

            <td data-label="Attribute Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e306 ">
              <p style="margin-bottom:0;">mop</p>
            </td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e313 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Sequence Space" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e282 ">

            </td>

            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e288 ">

            </td>

            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e294 ">
              <p style="margin-bottom:0;">Marine terms</p>
            </td>

            <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e300 ">
              <p style="margin-bottom:0;">130</p>
            </td>

            <td data-label="Attribute Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e306 ">
              <p style="margin-bottom:0;">mt</p>
            </td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e313 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Sequence Space" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e282 ">
              <p style="margin-bottom:0;">200-299</p>
            </td>

            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e288 ">
              <p style="margin-bottom:0;">Auto</p>
            </td>

            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e294 ">

            </td>

            <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e300 ">

            </td>

            <td data-label="Attribute Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e306 ">

            </td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e313 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Sequence Space" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e282 ">
              <p style="margin-bottom:0;">300-399</p>
            </td>

            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e288 ">
              <p style="margin-bottom:0;">Property</p>
            </td>

            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e294 ">

            </td>

            <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e300 ">

            </td>

            <td data-label="Attribute Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e306 ">

            </td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e313 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Sequence Space" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e282 ">

            </td>

            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e288 ">

            </td>

            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e294 ">
              <p style="margin-bottom:0;">Property location</p>
            </td>

            <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e300 ">
              <p style="margin-bottom:0;">310</p>
            </td>

            <td data-label="Attribute Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e306 ">
              <p style="margin-bottom:0;">pl</p>
            </td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e313 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Sequence Space" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e282 ">

            </td>

            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e288 ">

            </td>

            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e294 ">
              <p style="margin-bottom:0;">Property terms</p>
            </td>

            <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e300 ">
              <p style="margin-bottom:0;">320</p>
            </td>

            <td data-label="Attribute Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e306 ">
              <p style="margin-bottom:0;">pt</p>
            </td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e313 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Sequence Space" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e282 ">

            </td>

            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e288 ">

            </td>

            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e294 ">
              <p style="margin-bottom:0;">Property item</p>
            </td>

            <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e300 ">
              <p style="margin-bottom:0;">330</p>
            </td>

            <td data-label="Attribute Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e306 ">
              <p style="margin-bottom:0;">pi</p>
            </td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e313 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Sequence Space" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e282 ">
              <p style="margin-bottom:0;">400-499</p>
            </td>

            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e288 ">
              <p style="margin-bottom:0;">Business Owners Policy</p>
            </td>

            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e294 ">

            </td>

            <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e300 ">

            </td>

            <td data-label="Attribute Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e306 ">

            </td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e313 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Sequence Space" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e282 ">
              <p style="margin-bottom:0;">500-599</p>
            </td>

            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e288 ">
              <p style="margin-bottom:0;">Life</p>
            </td>

            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e294 ">

            </td>

            <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e300 ">

            </td>

            <td data-label="Attribute Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e306 ">

            </td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e313 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Sequence Space" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e282 ">
              <p style="margin-bottom:0;">600-699</p>
            </td>

            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e288 ">

            </td>

            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e294 ">

            </td>

            <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e300 ">

            </td>

            <td data-label="Attribute Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e306 ">

            </td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e313 ">
              <p style="margin-bottom:0;">Reserved for future product lines</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sequence Space" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e282 ">
              <p style="margin-bottom:0;">700-799</p>
            </td>

            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e288 ">

            </td>

            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e294 ">

            </td>

            <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e300 ">

            </td>

            <td data-label="Attribute Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e306 ">

            </td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e313 ">
              <p style="margin-bottom:0;">Reserved for future product lines</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sequence Space" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e282 ">
              <p style="margin-bottom:0;">1000-1100</p>
            </td>

            <td data-label="Product Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e288 ">
              <p style="margin-bottom:0;">Claims</p>
            </td>

            <td data-label="Attribute Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e294 ">

            </td>

            <td data-label="Sequence Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e300 ">

            </td>

            <td data-label="Attribute Abbreviation" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e306 ">

            </td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e313 ">

            </td>

          </tr>
        </tbody>
      </table>

## Products

We've created product codes using camel case, no spaces, prefaced by the product line abbreviation listed earlier on this page.

If you create other products, set the following information for each product:

- Line of Business = Property & Casualty (all products in this org)
- Product Family
- Type
- Sub Type

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296094e817">
              <p style="margin-bottom:0;">Line of Business</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296094e823">
              <p style="margin-bottom:0;">Product Family</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296094e829">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296094e835">
              <p style="margin-bottom:0;">Sub Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Line of Business" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e817 ">
              <p style="margin-bottom:0;">Property &amp; Casualty</p>
            </td>

            <td data-label="Product Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e823 ">
              <p style="margin-bottom:0;">Personal Lines</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e829 ">
              <p style="margin-bottom:0;">Auto</p>
            </td>

            <td data-label="Sub Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e835 ">
              <p style="margin-bottom:0;">Auto</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Line of Business" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e817 ">
              <p style="margin-bottom:0;">Property &amp; Casualty</p>
            </td>

            <td data-label="Product Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e823 ">
              <p style="margin-bottom:0;">Personal Lines</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e829 ">
              <p style="margin-bottom:0;">Auto</p>
            </td>

            <td data-label="Sub Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e835 ">
              <p style="margin-bottom:0;">Multi Auto</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Line of Business" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e817 ">
              <p style="margin-bottom:0;">Property &amp; Casualty</p>
            </td>

            <td data-label="Product Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e823 ">
              <p style="margin-bottom:0;">Personal Lines</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e829 ">
              <p style="margin-bottom:0;">Property</p>
            </td>

            <td data-label="Sub Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e835 ">
              <p style="margin-bottom:0;">Homeowners</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Line of Business" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e817 ">
              <p style="margin-bottom:0;">Property &amp; Casualty</p>
            </td>

            <td data-label="Product Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e823 ">
              <p style="margin-bottom:0;">Personal Lines</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e829 ">
              <p style="margin-bottom:0;">Property</p>
            </td>

            <td data-label="Sub Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e835 ">
              <p style="margin-bottom:0;">Renters</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Line of Business" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e817 ">
              <p style="margin-bottom:0;">Property &amp; Casualty</p>
            </td>

            <td data-label="Product Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e823 ">
              <p style="margin-bottom:0;">Personal Lines</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e829 ">
              <p style="margin-bottom:0;">Watercraft</p>
            </td>

            <td data-label="Sub Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e835 ">
              <p style="margin-bottom:0;">Watercraft</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Line of Business" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e817 ">
              <p style="margin-bottom:0;">Property &amp; Casualty</p>
            </td>

            <td data-label="Product Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e823 ">
              <p style="margin-bottom:0;">Personal Lines</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e829 ">
              <p style="margin-bottom:0;">Watercraft</p>
            </td>

            <td data-label="Sub Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e835 ">
              <p style="margin-bottom:0;">Multi Watercraft</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Line of Business" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e817 ">
              <p style="margin-bottom:0;">Property &amp; Casualty</p>
            </td>

            <td data-label="Product Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e823 ">
              <p style="margin-bottom:0;">Commercial Lines</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e829 ">
              <p style="margin-bottom:0;">Small Business</p>
            </td>

            <td data-label="Sub Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e835 ">
              <p style="margin-bottom:0;">Business Owners</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Line of Business" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e817 ">
              <p style="margin-bottom:0;">Life, Annuities, &amp; Disability</p>
            </td>

            <td data-label="Product Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e823 ">
              <p style="margin-bottom:0;">Individual</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e829 ">
              <p style="margin-bottom:0;">Life</p>
            </td>

            <td data-label="Sub Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e835 ">
              <p style="margin-bottom:0;">Whole</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Line of Business" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e817 ">
              <p style="margin-bottom:0;">Life, Annuities, &amp; Disability</p>
            </td>

            <td data-label="Product Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e823 ">
              <p style="margin-bottom:0;">Individual</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e829 ">
              <p style="margin-bottom:0;">Life</p>
            </td>

            <td data-label="Sub Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e835 ">
              <p style="margin-bottom:0;">Term</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Line of Business" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e817 ">
              <p style="margin-bottom:0;">Life, Annuities, &amp; Disability</p>
            </td>

            <td data-label="Product Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e823 ">
              <p style="margin-bottom:0;">Individual</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e829 ">
              <p style="margin-bottom:0;">Annuity</p>
            </td>

            <td data-label="Sub Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e835 ">
              <p style="margin-bottom:0;">Fixed</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Line of Business" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e817 ">
              <p style="margin-bottom:0;">Life, Annuities, &amp; Disability</p>
            </td>

            <td data-label="Product Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e823 ">
              <p style="margin-bottom:0;">Individual</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e829 ">
              <p style="margin-bottom:0;">Annuity</p>
            </td>

            <td data-label="Sub Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e835 ">
              <p style="margin-bottom:0;">Variable</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Line of Business" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e817 ">
              <p style="margin-bottom:0;">Life, Annuities, &amp; Disability</p>
            </td>

            <td data-label="Product Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e823 ">
              <p style="margin-bottom:0;">Individual</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e829 ">
              <p style="margin-bottom:0;">Annuity</p>
            </td>

            <td data-label="Sub Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e835 ">
              <p style="margin-bottom:0;">Immediate</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Line of Business" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e817 ">
              <p style="margin-bottom:0;">Life, Annuities, &amp; Disability</p>
            </td>

            <td data-label="Product Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e823 ">
              <p style="margin-bottom:0;">Individual</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e829 ">
              <p style="margin-bottom:0;">Annuity</p>
            </td>

            <td data-label="Sub Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e835 ">
              <p style="margin-bottom:0;">Deferred</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Line of Business" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e817 ">
              <p style="margin-bottom:0;">Life, Annuities, &amp; Disability</p>
            </td>

            <td data-label="Product Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e823 ">
              <p style="margin-bottom:0;">Individual</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e829 ">
              <p style="margin-bottom:0;">Disability</p>
            </td>

            <td data-label="Sub Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e835 ">
              <p style="margin-bottom:0;">Long Term</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Line of Business" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e817 ">
              <p style="margin-bottom:0;">Life, Annuities, &amp; Disability</p>
            </td>

            <td data-label="Product Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e823 ">
              <p style="margin-bottom:0;">Individual</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e829 ">
              <p style="margin-bottom:0;">Disability</p>
            </td>

            <td data-label="Sub Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e835 ">
              <p style="margin-bottom:0;">Short Term</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Line of Business" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e817 ">
              <p style="margin-bottom:0;">Life, Annuities, &amp; Disability</p>
            </td>

            <td data-label="Product Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e823 ">
              <p style="margin-bottom:0;">Group</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e829 ">
              <p style="margin-bottom:0;">Disability</p>
            </td>

            <td data-label="Sub Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e835 ">
              <p style="margin-bottom:0;">Long Term</p>
            </td>

          </tr>
        </tbody>
      </table>

## OmniScripts and Integration Procedures

Form all OmniScript and Integration Procedure names in camel case (camelCase).

Follow these guidelines when you set up OmniScripts and Integration Procedures:

- **Type** field
    
    - Set this field to the product line of this OmniScript or Integration Procedure
    - Prefix the value of this field with `ins` for OmniScripts and Integration Procedures common to all product lines
    - Create common groupings for OmniScripts and Integration Procedures used in similar areas
- **Sub Type** field
    
    A short and descriptive word or phrase, which will be used as part of the naming convention for Omnistudio Data Mappers

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296094e1350">
              <p style="margin-bottom:0;">Product line</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296094e1356">
              <p style="margin-bottom:0;">Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e1350 ">
              <p style="margin-bottom:0;">Auto</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e1356 ">
              <p style="margin-bottom:0;">Auto</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e1350 ">
              <p style="margin-bottom:0;">Homeowners</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e1356 ">
              <p style="margin-bottom:0;">Homeowners</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e1350 ">
              <p style="margin-bottom:0;">Renters</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e1356 ">
              <p style="margin-bottom:0;">Renters</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e1350 ">
              <p style="margin-bottom:0;">Watercraft</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e1356 ">
              <p style="margin-bottom:0;">Watercraft</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product line" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e1350 ">
              <p style="margin-bottom:0;">All lines</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d296094e1356 ">
              <p style="margin-bottom:0;">ins&lt;Type&gt;</p>
            </td>

          </tr>
        </tbody>
      </table>

## Data Mappers

Consistent naming conventions help you determine what product line a Data Mapper is used for and where it is used.

For Data Mappers used in OmniScripts and Integration Procedures, use the following conventions, without spaces:

<Product Line Abbreviation><Read/Trans/Post><Descriptor><OS/IP Subtype><OS/IP>

For example: wi\_ReadProducer\_QuoteOS

Where:

- Product Line Abbreviation
    
    - Use the product line abbreviation from the top of this page.
    - For Data Mappers used across product lines, prefix the name with the full Type of the OmniScript or Integration Procedure.
- Read/Trans/Post
    
    - Read: Use for Data Mappers of type Extract
    - Trans: Use for Data Mappers of type Transform
    - Post: Use for Data Mappers of type Load
- Descriptor
    
    A word or short phrase that gives a user a high-level understanding of how this Data Mapper is used.
- OS/IP Subtype
    
    The Sub Type field of the OmniScript or Integration Procedure that uses this Data Mapper. In combination with the Product Line Abbreviation, this lets the user find where this Data Mapper is used.
- OS/IP
    
    Either OS or IP, to tell the user whether this Data Mapper is used in an OmniScript or an Integration Procedure.

For Data Mappers used in Cards, use the following naming convention:

<Product Line Abbreviation><Read/Trans/Post><Descriptor>\_Card

Add the Card name in the Description field for the Data Mapper.

Where:

- Product Line Abbreviation
    
    - Use the product line abbreviation from the top of this page.
    - For Data Mappers used across product lines, prefix the name with the full Type of the OmniScript or Integration Procedure.
- Read/Trans/Post
    
    - Read: Use for Data Mappers of type Extract
    - Trans: Use for Data Mappers of type Transform
    - Post: Use for Data Mappers of type Load
- Descriptor
    
    A word or short phrase that gives a user a high-level understanding of how this Data Mapper is used.

## Calculation Procedures and Calculation Matrices

Create names of Calculation Procedure and Calculation Matrices in camel case. Begin each name with the Product Line Abbreviation from the list at the beginning of this page.