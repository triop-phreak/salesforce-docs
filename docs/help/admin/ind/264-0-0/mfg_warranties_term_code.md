---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 938dea240fa4c189beb3298123e1fc1579497c8b90ddff8dd1e48a0542f4b8cf
title: How Warranty Terms and Service Standards Information Is Represented in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_term_code.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_term_code.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10bf7f719620ff9737a00d2f668b1e5847580bf4a994cff5fa4a70c2de8cb66c
description: Learn how you can capture information about products, warranty terms and entitlements, and service standards.
products:
  - Manufacturing
release: "264"
---
# How Warranty Terms and Service Standards Information Is Represented in Manufacturing Cloud

Learn how you can capture information about products, warranty terms and entitlements, and service standards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95566e66">Requirement</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95566e69">Action</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95566e72">Example</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e66 ">A manufacturer wants to model each stock-keeping unit (SKUs) sold. Each product has a
            price that’s related to it and can be sold to a customer.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e69 ">Create Product records.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e72 ">Marine Exploration Corporation, a manufacturer, creates products for Marine Generator
            Gold-Y priced at $82,000, Marine Generator Silver-Z, Generator Rotor priced at $30,000, and
            Generator Regulator priced at $8,000.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e66 ">A manufacturer wants to model multiple products under a product family. A product
            family is collection of related products.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e69 ">Create picklist values for the Product Family field on the Product object.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e72 ">Marine Exploration Corporation creates the Marine Generators product family to group
            the Marine Generator Gold-Y and Marine Generator Silver-Z products.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e66 ">A manufacturer wants to model physical items of commercial value that are manufactured,
            delivered, sold to a customer, or installed as a part of another asset. An asset is an
            instance of a product.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e69 ">Create an Asset record.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e72 ">Marine Exploration Corporation sells a Marine Generator Gold-Y JS0609 asset to a
            partner.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e66 ">A manufacturer wants to define a relationship between two related products, such as a
            product and its part.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e69 ">Create a Product Related Material record.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e72 ">Marine Explorations Corporation creates a product relater material to define a
            relationship between Marine Generator Gold-Y and its component, Generator Rotor.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e66 ">A manufacturer wants to define the eligibility requirements and entitlements for
            warranties for products, product families, and assets.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e69 ">Create a Warranty Term record.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e72 ">Marine Exploration Corporation creates a standard warranty term called Marine Generator
            Standard Warranty with a warranty duration of 24 months, 60% labor covered, and 85% expenses
            covered.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e66 ">A manufacturer wants to extend or restrict the coverage of warranty terms based
            on product fault, labor effort required, or product part.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e69 ">Create a Warranty Term Coverage record.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e72 ">Marine Exploration Corporation extends the coverage of the Marine Generator
            Standard Warranty to cover the Generator Rotor product component and the Rotor Control
            Repair product labor code.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e66 ">A manufacturer wants to associate a warranty term to a product or product
            family.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e69 ">Create a Product Warranty Term record.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e72 ">Marine Exploration Corporation associates the Marine Generator Standard Warranty with
            the Marine Generator Gold-Y product.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e66 ">A manufacturer wants to associate a warranty term to an asset and define extended or
            restricted eligibility requirements or entitlements.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e69 ">Create an Asset Warranty record.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e72 ">Marine Exploration creates an asset warranty to extend coverage of the warranty of the
            Marine Generator Gold-Y JS0609 asset. They extend the labor covered to 75% and expenses
            covered to 90%.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e66 ">A manufacturer wants to define unique codes to standardize the definitions of labor
            activities, product faults, and expenses.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e69 ">Create a Code Set record.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e72 ">
            <p>Marine Exploration Corporation creates these code sets:</p>
            <ul>
              <li>Generator Rotor Control Repair</li>
              <li>Generator Regulator Repair</li>
              <li>Overheating Rotor Control</li>
              <li>Malfunctioning Generator Regulator</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e66 ">A manufacturer wants group logically related codes.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e69 ">Create picklist values for the Code Set Type field in the Code Set object.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e72 ">Marine Exploration Corporation creates a Labor Expense code set type to group all code
            sets on labor expenses.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e66 ">A manufacturer wants to associate a code set on a product fault with a product or a
            product family.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e69 ">Create a Product Fault Code record.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e72 ">
            <p>Marine Exploration Corporation creates product fault codes to associate these code sets
              with each other:</p>
            <ul>
              <li>Overheating Rotor Control code set with the Generator Rotor product</li>
              <li>Malfunctioning Generator Regulator code set with the Generator Regulator
                product</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e66 ">A manufacturer wants to associate a code set on a labor service with a product or a
            product family and specify estimated effort.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e69 ">Create a Product Labor Code record.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e72 ">
            <p>Marine Exploration Corporation creates product labor codes to associate the following
              with each other:</p>
            <ul>
              <li>Generator Rotor Control Repair code set with the Generator Rotor product</li>
              <li>Generator Regulator Repair code set with the Generator Regulator product</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e66 ">A manufacturer wants to create a relationship between two code sets, such as a product
            labor code and a product fault code.</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e69 ">Create a Codeset Relationship record.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d95566e72 ">
            <p>Marine Exploration Corporation creates code set relationships to associate these
              code-sets with each other:</p>
            <ul>
              <li>Overheating Rotor Control code set with the Generator Rotor Control Repair code
                set</li>
              <li>Malfunctioning Generator Regulator code set with the Generator Regulator Repair
                code set</li>
            </ul>
          </td>

        </tr>
      </tbody>
    </table>