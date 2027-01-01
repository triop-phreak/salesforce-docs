---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 083106a63d55609470aa514c52470bc16af8f22847f65bc68f7690baa65351b4
title: How Product Information Is Represented In Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_types_of_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_types_of_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d55c6905bb48804649f41dcb81e6578b41bafe6dc23f5ee0b0124bc22047847b
description: Learn how you can capture information about products with Automotive Cloud.
products:
  - Automotive
release: "264"
---
# How Product Information Is Represented In Automotive Cloud

Learn how you can capture information about products with Automotive Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117899e63">Requirement</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117899e66">Example</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117899e69">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e63 ">
            <p style="margin-bottom:0;">A company sells vehicles under different brand names to create distinct customer bases for
              each brand of cars.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e66 ">
            <p style="margin-bottom:0;">Neo Motors Corp has two brands, Neo Vista and MotoLux.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e69 ">Create Business Brands records.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e63 ">
            <p style="margin-bottom:0;">A company sells an assortment of vehicles, parts, and accessories to various dealer
              account groups.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e66 ">
            <p style="margin-bottom:0;">Neo Motors has an official list of specific car models, spare parts, and peripheral
              accessories that Badger Motors dealers can sell.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e69 ">Create Catalog records.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e63 ">
            <p style="margin-bottom:0;">A company classifies its products into logical groups to simplify business operations.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e66 ">
            <p style="margin-bottom:0;">Neo Motors has a category of products called Luxury Cars with multiple vehicle models
              related to it.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e69 ">Create Category records.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e63 ">
            <p style="margin-bottom:0;">A company must define its stock-keeping units (SKUs). Each product is an item that has a
              price related to it and can be sold to a customer.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e66 ">
            <p style="margin-bottom:0;">Neo Motors sells a Neo Civic Sport vehicle priced at $50,000. Neo Motors also sells a
              AutoPressure tire gauge priced at $13. </p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e69 ">Create Product records.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e63 ">
            <p style="margin-bottom:0;">A company sells several variants of the same make and model of a vehicle. Each variant has
              its own stylistic and performance specifications.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e66 ">
            <p style="margin-bottom:0;">Neo Motors sells a vehicle model called Neo Civic Blue LS that has switchblade doors, a
              deep cycle battery, with 90-BHP power.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e69 ">Create Vehicle Definition records.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e63 ">
            <p style="margin-bottom:0;">A company wants to create a bundle of products that are always sold together, such as a
              specific vehicle model along with its engine, suspension, and steering.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e66 ">
            <p style="margin-bottom:0;">Neo Motors creates a bundle of products for each vehicle model that includes the spare
              parts that are compatible with the car and the accessories that are designed for the
              car.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e69 ">Create Product Related Component and Product Relationship Type records.</td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e63 ">
            <p style="margin-bottom:0;">A company procures different vehicle components from Tier-1 or Tier-2 suppliers and maps
              these components to the final products that they sell.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e66 ">
            <p style="margin-bottom:0;">NeoG Gear Box 2100 is a product that’s used in the Neo Civic Blue LS variant.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117899e69 ">Create Product Related Material records.</td>

        </tr>
      </tbody>
    </table>