---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d709f7e03522297446ebaea59dbf985eeed2c0bba0f6e97d1462a2cd2e0f0212
title: CPQ:Runtime:InvokeOdinNotification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_cpq_runtime_invokeodinnotification_251978.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_runtime_invokeodinnotification_251978.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87d7770850627f6e2c90b2dae609f2af974fb0ecd889342b4d3a7f32e8b709ff
description: This permission set provides Access to Order Management Integration Layer notification APIs for order and order item updates.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CPQ:Runtime:InvokeOdinNotification

This permission set provides Access to Order Management Integration Layer notification APIs for order and order item updates.

## Object Level Access

Recommended level of access for the objects that are part of the CPQ:Runtime:InvokeOdinNotification permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d352016e40">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d352016e46">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Account Discount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Account Discount Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Account Discount Pricing</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Account Pricing</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Applied Promotion</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Applied Promotion Affected Asset</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Asset</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read, Create, Update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Catalog</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Contract Document</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Contract Document Discount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Contract Document Discount Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Contract Document Discount Pricing</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Opportunity</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Order</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read, Create, Update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Order Applied Promotion</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read, Create, Update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Order Applied Promotion Affected Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Order Discount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Order Discount Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Order Discount Pricing</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Order Pricing</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read, Create, Update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Order Product Relationship</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Pricebook2</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Price List</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Price List Entry</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Pricing Element</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Pricing Variable</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Product2</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">ProductAttribXN</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Product Configuration Procedure</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Product Override Definition</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Product Relationship</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Promotion</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Promotion Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Quote Applied Promotion</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Quote Applied Promotion Affected Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Quote Discount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Quote Discount Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Quote Discount Pricing</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Quote Group</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Time Plan</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Time Policy</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Calculation Matrix</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Calculation Matrix Row</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Calculation Matrix Version</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Calculation Procedure</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Calculation Procedure Step</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Calculation Procedure Variable</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Calculation Procedure Version</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Batch Queue</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Bundle</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Map Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Object Interface</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Staged Data</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Entity Filter</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Offering Procedure</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Rule</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Rule Action</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Rule Assignment</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Rule Filter</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e40 ">
              <p style="margin-bottom:0;">Vlocity Rule Variable</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d352016e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
        </tbody>
      </table>