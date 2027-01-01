---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 579ad1dff8184bbdcd06cc5062ea56509b5f9e547d031947ee542a501016014a
title: Default Pricing Context Fields (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/default_context_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.default_context_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e2a1634ae41cf1ac99b85bc38e7a70890ef43e3902baf505d623fa28e7fab0d
description: The core pricing context includes these fields. To avoid errors, don't use these field or alias names when configuring additional context fields. Account-related and product-related attributes are for condition searches. Only order-related attributes are supported for user exits.
products:
  - Consumer Goods
release: "264"
---
# Default Pricing Context Fields (Enhanced Model)

The core pricing context includes these fields. To avoid errors, don't use these field or alias names when configuring additional context fields. Account-related and product-related attributes are for condition searches. Only order-related attributes are supported for user exits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99361e68">Context Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99361e71">Source</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99361e74">Fieldname</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99361e77">Field Alias</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99361e80">Note</th>
          </tr>
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d99361e86">Dependent Toggles</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99361e89">Text</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99361e92">Text</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99361e95">—</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Customer Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Account</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Account_Number__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Customer Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Account</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">—</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Usage</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">Hard-Coded to Delivery</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Customer Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Account</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Name</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Customer Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Account</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">ShippingCity</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">City</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Customer Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Account</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">ShippingCountry</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Country</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Customer Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Account</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">ShippingPostalCode</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">ZipCode</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Customer Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Account</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">ShippingState</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">State</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Customer Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">AccountExtension</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Class_Of_Trade__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">ClassOfTrade</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Customer Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">AccountExtension</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Company_Type__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">CompanyType</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Customer Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">AccountExtension</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Priority__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Priority</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Customer Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">AccountExtension</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Tax_Jurisdiction_Code__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">TaxJurisdictionCode</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Category__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Category</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Criterion_1_Product__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Criterion1PKey</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Criterion_2_Product__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Criterion2PKey</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Criterion_3_Product__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Criterion3PKey</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Criterion_4_Product__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Criterion4PKey</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Criterion_5_Product__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Criterion5PKey</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Criterion_6_Product__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Criterion6PKey</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">GTIN__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">EAN</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Competitive_Product__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">ForeignProduct</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Consumer_Goods_Product_Code__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Product_Level__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">OrgLevel</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Id</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">PKey</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Product_Type__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">PrdType</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Description_1_Language_1__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">productDescriptionLang</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">Used for adding order item to memory</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Product_Short_Code__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">ShortId</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">State__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">State</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Product Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Product</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Tax_Classification__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">TaxClassification</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Bill_Recipient_Account__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">BillToCustomerPKey</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Order_Date__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">CommitDate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Currency__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Cur</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Currency__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Currency</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Delivery_Recipient__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">DeliveryRecipientPKey</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">—</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">DiChnl</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">Hard-Coded to empty string</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">—</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Division</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">Hard-Coded to empty string</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Header_Discount_Percentage__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">HeaderDiscount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Id</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Order_Id__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">Part of order attributes array</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Order_Template__r.Generate_Pricing_Log__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Log</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Order_Template__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Meta</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Order_Account__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">Orderer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Payer__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">PayerCustomerPKey</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">
              <p>Currency__c</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Delivery_Date__c</p>
            </td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">PricingDate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_1__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">PricingInfo1</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_2__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">PricingInfo2</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_3__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">PricingInfo3</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_4__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">PricingInfo4</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_5__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">PricingInfo5</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_6__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">PricingInfo6</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_7__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">PricingInfo7</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_8__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">PricingInfo8</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_9__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">PricingInfo9</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_10__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">PricingInfo10</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Responsible__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">ResponsiblePKey</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Calculation_Schema__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">SchemaId</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Price__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">basePrice</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Base_Price__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">basePriceReceipt</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Order_Item_Template__r.Calculation_Group__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">calculationGroup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Discount__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">discount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Gross_Value_Receipt__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">grossValueReceipt</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Parent_Type__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">parentType</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Id</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">pKey</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Consumer_Goods_Product_Code__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">prdId</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Product__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">prdMainPKey</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Price__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">price</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Order_Item_Template__r.Price_Effect__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">priceEffect</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Price_Receipt__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">priceReceipt</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_1__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">pricingInfo1</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_2__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">pricingInfo2</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_3__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">pricingInfo3</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_4__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">pricingInfo4</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_5__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">pricingInfo5</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_6__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">pricingInfo6</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_7__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">pricingInfo7</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_8__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">pricingInfo8</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_9__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">pricingInfo9</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Pricing_Info_10__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">pricingInfo10</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Promotion__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">promotionPKey</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Quantity__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">quantity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">UoM__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">quantityLogisticUnit</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Order_Item_Template__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">sdoItemMetaPKey</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Parent_Order_Item__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">sdoParentItemPKey</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Special_Price__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">specialPrice</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Special_Price_Receipt__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">specialPriceReceipt</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Tax_Classification__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">taxClassification</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Description_1_Language_1__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">text1</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Order_Item_Template__r.Description__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Value__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">value</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Dependent Toggles" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e68 d99361e86 ">Order Information</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e71 d99361e86 ">Order Items</td>

            <td data-label="Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e74 d99361e89 ">Value_Receipt__c</td>

            <td data-label="—" class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e77 d99361e92 ">valueReceipt</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99361e80 d99361e95 ">—</td>

          </tr>
        </tbody>
      </table>