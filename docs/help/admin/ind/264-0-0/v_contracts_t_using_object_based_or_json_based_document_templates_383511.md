---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fe9c2b09743cec6bcdcfd0fc485a2187f2338632c8ac3cf9ce3f5a277a0326c
title: Using Object-Based or JSON-Based Document Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_using_object_based_or_json_based_document_templates_383511.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_object_based_or_json_based_document_templates_383511.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9643836c84575d7a7af57cdbd37f2fd9d27a39a6eb9ccca7fab7280f9ab342e1
description: "There are two types of contract document templates, based on how token mapping occurs: object-based and JSON-based. Templates based on Microsoft Word and Microsoft PowerPoint documents must be JSON-based."
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Using Object-Based or JSON-Based Document Templates

There are two types of contract document templates, based on how token mapping occurs: object-based and JSON-based. Templates based on Microsoft Word and Microsoft PowerPoint documents must be JSON-based.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65953e27">
            <p style="margin-bottom:0;">Characteristic</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65953e32">
            <p style="margin-bottom:0;">Object-Based Mapping Document
              Template</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65953e37">
            <p style="margin-bottom:0;">JSON-Based Mapping Document
              Template</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Characteristic" class="slds-cell-wrap" style="vertical-align:top;" headers="d65953e27 ">
            <p style="margin-bottom:0;">Usage</p>
          </td>
          <td data-label="Object-Based Mapping Document Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d65953e32 ">
            <p style="margin-bottom:0;">Use to create documents from Contract, Quote,
              Opportunity, and Order objects that map fields into the template. For
              Opportunity, Order, and Quote objects, only PDF documents are
              supported.</p>
          </td>
          <td data-label="JSON-Based Mapping Document Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d65953e37 ">
            <p style="margin-bottom:0;">Use to create document from JSON data input. This
              template is data source agnostic. Data can come from any Salesforce
              object or data that is captured elsewhere, such as in an
              Omniscript.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Characteristic" class="slds-cell-wrap" style="vertical-align:top;" headers="d65953e27 ">
            <p style="margin-bottom:0;">Design</p>
          </td>
          <td data-label="Object-Based Mapping Document Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d65953e32 ">
            <p style="margin-bottom:0;">Users with functional skillsets, such as business
              analysts, product managers, and legal analysts, can build object-based
              templates.</p>
          </td>
          <td data-label="JSON-Based Mapping Document Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d65953e37 ">
            <p style="margin-bottom:0;">Users with functional skillsets, such as business
              analysts, product managers, and legal analysts, can build object-based
              templates, but knowledge of Omnistudio Data Mapper, Omniscript, or other JSON
              sources is required.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Characteristic" class="slds-cell-wrap" style="vertical-align:top;" headers="d65953e27 ">
            <p style="margin-bottom:0;">Item section</p>
          </td>
          <td data-label="Object-Based Mapping Document Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d65953e32 ">
            <p style="margin-bottom:0;">An item section can pull data from line items and
              display it in a grid. Rows in the grid cannot be filtered. An item
              section can display only line item information and cannot display
              product attributes.</p>
          </td>
          <td data-label="JSON-Based Mapping Document Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d65953e37 ">
            <p style="margin-bottom:0;">An item section can pull data from any data
              source, line items, pricing tables, contract lists, and so on. Using
              declarative mappings, item sections can display product attributes from
              line items.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Characteristic" class="slds-cell-wrap" style="vertical-align:top;" headers="d65953e27 ">
            <p style="margin-bottom:0;">Repeating content section</p>
          </td>
          <td data-label="Object-Based Mapping Document Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d65953e32 ">
            <p style="margin-bottom:0;">Not available</p>
          </td>
          <td data-label="JSON-Based Mapping Document Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d65953e37 ">
            <p>A repeating content section can pull data from
              any data source, line items, pricing tables, contract lists, and so on.
              Using declarative mappings, item sections can display product attributes
              from line items.</p>
            <p style="margin-bottom:0;">You can filter section
              lines using formulas.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Characteristic" class="slds-cell-wrap" style="vertical-align:top;" headers="d65953e27 ">
            <p style="margin-bottom:0;">Conditional template sections</p>
          </td>
          <td data-label="Object-Based Mapping Document Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d65953e32 ">
            <p style="margin-bottom:0;">Conditionalize content based on products or
              entity filters.</p>
          </td>
          <td data-label="JSON-Based Mapping Document Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d65953e37 ">
            <p style="margin-bottom:0;">Conditionalize content based on formulas. Define
              conditional sections and repeating content display filters.</p>
          </td>
        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

Using Document Generation in Vlocity, you cannot use object-based templates. You must use JSON-based templates. Object-based templates apply only to specific objects, such as Contract, Opportunity, Order, and Quote.

- **[Conditionalizing Line Items Using Formulas](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_conditionalizing_line_items_using_formulas_383565.htm&release=264.0.0&type=5)**  
    You can include line items in a repeating content section or an item section in a contract only if certain criteria are met. In JSON-based mapping document templates, you can use formulas to display or hide line items in a repeating content or in an item section.