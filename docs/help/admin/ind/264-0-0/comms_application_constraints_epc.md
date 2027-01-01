---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cef319254dd7fd6bef9cf7b7d5220cb2e5456029b4bbc8fe89ba8d06c8fbcd4c
title: Implementation Guardrails for Enterprise Product Catalog (EPC)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_application_constraints_epc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_application_constraints_epc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f01652dba1df710a242879a70bfaff13aa4f7187682f325138683f7f97863a5f
description: "Here is some critical information about EPC:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Implementation Guardrails for Enterprise Product Catalog (EPC)

Here is some critical information about EPC:

- Salesforce Security profiles are not supported.
- You must manage product attributes using Product Designer or Product Console. Do not use Salesforce Classic UI.
- Configure promotions with a maximum of 23 single line items with 10 attributes in specific. This limitation only applies to Product Console, and not to Pricing Designer.
- The range for the number of Product Catalog translations in the Translation Object is up to 50,000.
- The recommended levels for Product Hierarchy are 3 to 4.
- Product Designer:
    
    - The recommended number of assigned attributes per product is 50 or fewer for Classic Cart, and 80–100 for Standard Cart.
    - Objects, products, and offerings can have only one facet, which must be General Properties.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note Avoid having more than 1100 order line items under a single root. Exceeding this limit can cause Generate Compile Data job failures.

## Single-Bundle Compile Ceiling: Bundle Size versus Compilation Outcome

The single-bundle compile ceiling determines how large a single bundle can compile.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Bundle Size</td><td class="slds-cell-wrap">Results</td><td class="slds-cell-wrap">Description</td></tr><tr class=""><td class="slds-cell-wrap">500 children</td><td class="slds-cell-wrap">Pass</td><td class="slds-cell-wrap">Pass, Runtime Transactions feasible with LBA, NoResponse</td></tr><tr class=""><td class="slds-cell-wrap">1000 children</td><td class="slds-cell-wrap">Amber Pass</td><td class="slds-cell-wrap">Matches and beats Rev Cloud's 1,000-in-a-bundle claim</td></tr><tr class=""><td class="slds-cell-wrap">1500 children</td><td class="slds-cell-wrap">Fail</td><td class="slds-cell-wrap">Not viable due to Apex heap limit</td></tr></tbody></table>

- Implementation guidelines and observations:
- Recommended Bundle Structure ~500 Children per bundle for reasonable headroom.
- Recommended maximum: ~1,000 children per bundle, 200 children were made orderable and 1,299 were set to optional (Quantity\_\_c = 0). Add-to-cart added only the 201 orderable OLIs. Setting Quantity\_\_c = 0 doesn’t reduce compile cost because the full hierarchy is still compiled. It only affects runtime add-to-cart behavior (only for standard).
- On the 1,500-child bundle test, observed heap limit.

## EPC Compile Coverage (With Enhanced Cache Compilation)

 
| Metric | Value |
| --- | --- |
| Products (Product2) | 30000 |
| Promotions | 7500+ |
| Total Price List Entry | 150,000+ |
| Active Price List Entry | 142,000+ |
| Promo Adjustments | 150,000+ |
| Products with Promo Adjustments | 8,000+ |
| Product Configuration Procedures (PCP) | 10,000+ |

Key highlight:Enhanced Cache Compile Support helped achieve more than 50,000 Price List Entry support and above 10,000 Product Configuration Procedures.

Rule-Compile Ceiling (DML Row Limit)

The 10,000 row DML ceiling is crossed from 2,250 through 2,700 active rules. This is a rule-authoring ceiling that governs which tiers can be deployed together, not a per-cart-operation limit. The ceiling originates from CpqCompileDataUtility.resolveCompileTemporaryData.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Active Rules</td><td class="slds-cell-wrap">Result</td></tr><tr class=""><td class="slds-cell-wrap">2,250</td><td class="slds-cell-wrap">Compiles successfully</td></tr><tr class=""><td class="slds-cell-wrap">2,000</td><td class="slds-cell-wrap">Compiles successfully</td></tr><tr class=""><td class="slds-cell-wrap">1,800</td><td class="slds-cell-wrap">Compiles successfully</td></tr><tr class=""><td class="slds-cell-wrap">1,260</td><td class="slds-cell-wrap">Compiles successfully</td></tr><tr class=""><td class="slds-cell-wrap">2,700</td><td class="slds-cell-wrap">Too many DML rows (10,001 limit exceeded)</td></tr><tr class=""><td class="slds-cell-wrap">3,060</td><td class="slds-cell-wrap">Too many DML rows (10,001 limit exceeded)</td></tr><tr class=""><td class="slds-cell-wrap">5,760</td><td class="slds-cell-wrap">Too many DML rows (10,001 limit exceeded)</td></tr></tbody></table>

Calculation Procedures and Business Rule Engine

A Calculation Procedure is a series of calculations performed on matrix lookups and user-defined variables and constants. A Calculation Matrix is a table that looks up information that uses multiple input dimensions and returns the corresponding output value.

The Business Rules Engine simplifies eligibility and qualification decisions, and lets you automate complex decision-making to find solutions faster. Its key components are expression sets and lookup tables. Lookup tables consist of decision matrices and decision tables.

**NOTE**: We support Decision Matrices and Expression Sets through the Salesforce Business Rules Engine (BRE), which you can use with the OmniStudio Standard Runtime. However, Calculation Procedures and Calculation Matrices are not supported in Omnistudio Standard Runtime.

Matrix Row Size Limits

For optimum system performance, use up to 500,000 records for matrix rows in Calculation Procedures and Business Rules Engine. However, the Business Rules Engine can support up to 1,000,000 records. It is recommended to use Business Rules Engine as it provides better performance and scalability compared to Calculation Procedures.

You can migrate Calculation Procedures and Calculation Matrices to the Business Rules Engine. For more information, see [Calculation Matrix and Procedure Migration to Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.migrating_calc_matrix_calc_procd.htm&language=en_US).

Calculation Matrix Scalability: API Response Time Benchmarks

This table evaluates the performance and scalability of Classic DC and Standard Cart APIs by tracking their response times as the Calculation Matrix scales from 50,000 to 1 million rows. It provides benchmark data to help identify latency trends and assess how execution speeds degrade under increasing data loads across different matrix versions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:14.285714285714285%"> <col style="width:14.285714285714285%"> <col style="width:14.285714285714285%"> <col style="width:14.285714285714285%"> <col style="width:14.285714285714285%"> <col style="width:14.285714285714285%"> <col style="width:14.285714285714285%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Matrix</td><td class="slds-cell-wrap" style="vertical-align:top;">Rows</td><td class="slds-cell-wrap" style="vertical-align:top;">Basket APIs - Classic: AddToBasket</td><td class="slds-cell-wrap" style="vertical-align:top;">Basket APIs - Classic: GetOfferDetails</td><td class="slds-cell-wrap" style="vertical-align:top;">Basket APIs - CPQNext: AddToBasket</td><td class="slds-cell-wrap" style="vertical-align:top;">Cart APIs - Classic: PutCartItem</td><td class="slds-cell-wrap" style="vertical-align:top;">Cart APIs – CPQNext: PutCartsItems</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">V1</td><td class="slds-cell-wrap" style="vertical-align:top;">50,000</td><td class="slds-cell-wrap" style="vertical-align:top;">1.52</td><td class="slds-cell-wrap" style="vertical-align:top;">1.39</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">3.29</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">V2</td><td class="slds-cell-wrap" style="vertical-align:top;">100,000</td><td class="slds-cell-wrap" style="vertical-align:top;">2.29</td><td class="slds-cell-wrap" style="vertical-align:top;">1.47</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">3.86</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">V3</td><td class="slds-cell-wrap" style="vertical-align:top;">200,000</td><td class="slds-cell-wrap" style="vertical-align:top;">2.75</td><td class="slds-cell-wrap" style="vertical-align:top;">1.83</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">4.14</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">V4</td><td class="slds-cell-wrap" style="vertical-align:top;">500,000</td><td class="slds-cell-wrap" style="vertical-align:top;">2.95</td><td class="slds-cell-wrap" style="vertical-align:top;">1.87</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">4.42</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">V5</td><td class="slds-cell-wrap" style="vertical-align:top;">1,000,000</td><td class="slds-cell-wrap" style="vertical-align:top;">5.35</td><td class="slds-cell-wrap" style="vertical-align:top;">2.3</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">9.84</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td></tr></tbody></table>

Business Rules Engine Scalability: Classic DC versus CPQNext (Standard DC and Standard Cart) API Response Time Benchmarks

This table compares the performance and scalability of Classic versus CPQNext Basket and Cart APIs by tracking their response times as the Business Rules Engine scales from 50,000 to 1 million rows. It provides benchmark data to evaluate how efficiently each API architecture handles increasing data loads and to highlight the latency improvements offered by the CPQNext framework.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:14.285714285714285%"> <col style="width:14.285714285714285%"> <col style="width:14.285714285714285%"> <col style="width:14.285714285714285%"> <col style="width:14.285714285714285%"> <col style="width:14.285714285714285%"> <col style="width:14.285714285714285%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Matrix Version</td><td class="slds-cell-wrap" style="vertical-align:top;">Rows</td><td class="slds-cell-wrap" style="vertical-align:top;">Basket APIs – Classic: AddToBasket (s)</td><td class="slds-cell-wrap" style="vertical-align:top;">Basket APIs – Classic: GetOfferDetails (s)</td><td class="slds-cell-wrap" style="vertical-align:top;">Basket APIs – CPQNext: addToBasket (s)</td><td class="slds-cell-wrap" style="vertical-align:top;">Cart APIs – Classic: putCartsItems (s)</td><td class="slds-cell-wrap" style="vertical-align:top;">Cart APIs – CPQNext: putCartsItems (s)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">V1</td><td class="slds-cell-wrap" style="vertical-align:top;">50,00</td><td class="slds-cell-wrap" style="vertical-align:top;">1.39</td><td class="slds-cell-wrap" style="vertical-align:top;">1.21</td><td class="slds-cell-wrap" style="vertical-align:top;">1.15</td><td class="slds-cell-wrap" style="vertical-align:top;">2.69</td><td class="slds-cell-wrap" style="vertical-align:top;">1.86</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">V2</td><td class="slds-cell-wrap" style="vertical-align:top;">100,000</td><td class="slds-cell-wrap" style="vertical-align:top;">2.26</td><td class="slds-cell-wrap" style="vertical-align:top;">1.34</td><td class="slds-cell-wrap" style="vertical-align:top;">1.35</td><td class="slds-cell-wrap" style="vertical-align:top;">3.25</td><td class="slds-cell-wrap" style="vertical-align:top;">1.93</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">V3</td><td class="slds-cell-wrap" style="vertical-align:top;">200,000</td><td class="slds-cell-wrap" style="vertical-align:top;">2.56</td><td class="slds-cell-wrap" style="vertical-align:top;">1.44</td><td class="slds-cell-wrap" style="vertical-align:top;">1.4</td><td class="slds-cell-wrap" style="vertical-align:top;">4.4</td><td class="slds-cell-wrap" style="vertical-align:top;">2.04</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">V4</td><td class="slds-cell-wrap" style="vertical-align:top;">500,000</td><td class="slds-cell-wrap" style="vertical-align:top;">2.73</td><td class="slds-cell-wrap" style="vertical-align:top;">1.3</td><td class="slds-cell-wrap" style="vertical-align:top;">1.52</td><td class="slds-cell-wrap" style="vertical-align:top;">3.71</td><td class="slds-cell-wrap" style="vertical-align:top;">2.22</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">V5</td><td class="slds-cell-wrap" style="vertical-align:top;">1,000,000</td><td class="slds-cell-wrap" style="vertical-align:top;">3.01</td><td class="slds-cell-wrap" style="vertical-align:top;">1.89</td><td class="slds-cell-wrap" style="vertical-align:top;">1.61</td><td class="slds-cell-wrap" style="vertical-align:top;">9.2</td><td class="slds-cell-wrap" style="vertical-align:top;">2.49</td></tr></tbody></table>

## Price List Entry Record Retrieval Limits Across Classic CPQ APIs

Classic CPQ APIs restrict SOQL queries on the PriceListEntry\_\_c object to fetch a maximum of 10,000 records. If there are over 10,000 PriceListEntry\_\_c records in a PriceList, querying/filtering is permitted solely on the Product2 related fields.This is applicable to both Classic and Standard Cart APIs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">CPQ API</td><td class="slds-cell-wrap">Sample Input Request</td><td class="slds-cell-wrap">Price List Entry Records</td></tr><tr class=""><td class="slds-cell-wrap">getCartsProducts with no extra input parameters</td><td class="slds-cell-wrap">/services/apexrest/{NAMESPACE}/v2/cpq/carts/{CART_ID}/products</td><td class="slds-cell-wrap">First 10,000 records</td></tr><tr class=""><td class="slds-cell-wrap">getCartsProducts with the filters parameter on Product2 related fields</td><td class="slds-cell-wrap">/services/apexrest/{NAMESPACE}/v2/cpq/carts/{CART_ID}/products?filters=Product2.ProductCode:Code1_Code2_Code3</td><td class="slds-cell-wrap">First 10,000 records matching the filters parameter</td></tr><tr class=""><td class="slds-cell-wrap">getCartsProducts with the query and searchBy parameters on Product2 related fields</td><td class="slds-cell-wrap">/services/apexrest/{NAMESPACE}/v2/cpq/carts/{CART_ID}/products?searchBy=Product2.ProductCode&amp;query=Code1</td><td class="slds-cell-wrap">First 10,000 records matching the query parameters</td></tr></tbody></table>