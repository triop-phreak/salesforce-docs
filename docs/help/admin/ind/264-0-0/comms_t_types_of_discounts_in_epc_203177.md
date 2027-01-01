---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c864f81b5e10dc071fae6e5695c38aaa2e20edc6cb69fc369888354f346d91b4
title: Types of Discounts in EPC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_types_of_discounts_in_epc_203177.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_types_of_discounts_in_epc_203177.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6bc92f3215e171e8548f19a94fa6770759d181931a786d1f939734ed0725043
description: Discounts can be applied to orders, accounts, or contracts. Each discount type can be associated with products or specific categories or catalogs (a group of products). Discounts have a duration with an effective end date and can be applied to future contracts or accounts. You can apply discounts to all items in your cart or individual items in your cart. You can also adjust the discount manually.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Types of Discounts in EPC

Discounts can be applied to orders, accounts, or contracts. Each discount type can be associated with products or specific categories or catalogs (a group of products). Discounts have a duration with an effective end date and can be applied to future contracts or accounts. You can apply discounts to all items in your cart or individual items in your cart. You can also adjust the discount manually.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

You can have zero or more products and zero or more categories.

Salesforce provides three types of discounts:

## Order-Based Discounts

An order-based discount is defined as a one-time discount that is applied at the time of the purchase. With order-based discounts, you can identify, create, and apply a discount for that order against a specific product or a collection of products (catalogs or categories). You can specify a reduction in price using a percentage (for example 10% off on your phone plan) or an absolute value (for example $10 off all iPhone accessories).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)

Tip

Order-based discounts are useful during a conversation between a sales representative and a CSR during an active sales order to incentivize a behavior during the purchase process. You can apply an order-based discount to a single item in the cart or all items in the cart.

Order-based discounts differ from account-based and contract-based discounts as follows:

- Order-based discounts can only be applied once to the product or catalog for that instance of the order.
- Order-based discounts can be applied to opportunities and quotes.

For more information, see [Define a New Discount in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_t_define_a_new_discount_in_the_product_console_203224.htm&release=264.0.0&type=5 "To use Discounts, you must run the Create Default Time Policy job at least once. This is required to define recurring adjustments for contextual discounts. There are validations that check for the existence of the Time Policy created by the job and errors occur if something is required.").

## Account-Based Discounts

An account-based discount allows you to apply a reduction in prices to products and services in the future. This discount type applies to all orders or individual orders in your account. You can save account-based discounts for future use. This means that the account-based discounts can be applied toward any future purchases made as part of the account till the validity of the discount ends.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)

Tip

Account-based discounts are most relevant during a conversation between a CSR and a customer, especially to retain the business of a loyal customer (part of the loyalty and retention program).

For example, ABC Headquarters negotiates a 15% discount for all internet services. The negotiated discount is stored in ABC's account. This means that any future orders for account ABC will receive a 15% discount on internet services.

For more information, see [Create an Account-Based Discount](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_an_account_based_discount_203518.htm&release=264.0.0&type=5 "Account-based discounts apply to all employees of a company who use a specific plan or service.").

## Contract-Based Discounts

A contract-based discount applies the negotiated discount specified in the contract to the product or catalog being purchased. Contract-based discounts are tied to frame agreements. When a contract is created as a frame agreement with applicable discounts, you can update the discounts based on the agreement in the Industries CPQ Cart. The agreement is updated with a new version with the revised discounts applied to it.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)

Tip

Contract-based discounts are useful during the contract negotiation phase and may become a part of a frame agreement.

For example, an account executive negotiates and establishes a 5% discount on all accessories for employees of company ABC who have purchased iPhone products. The 5% discount is stored under company ABC. When any new employee joins company ABC, the 5% discount is applied automatically when they add any iPhone accessories to the cart.

For more information, see [Create a Contract-Based Discount](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_contract_based_discount_203552.htm&release=264.0.0&type=5 "A contract-based discount applies the discount against a contract. You can use frame agreements to set up product level, category level, and account level discounts and use them to drive pricing of future sales. By using frame agreements, you can avoid the need for individual contracts for each new deal because terms are pre-negotiated by the frame agreement. You must create a frame agreement and activate the contract for the contract-based discount to be activated.").