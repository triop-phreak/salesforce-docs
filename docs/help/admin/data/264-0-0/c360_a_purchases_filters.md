---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab99c6e1989be39950b90b74f5d137119682ccb652f44c77bd1955c4302ea0b3
title: Purchases Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_purchases_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_purchases_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a12b52636596247caed5bd2b65fb9e5f9f2b1aff6a6ed5b14d5a6e42f3752d6
description: Here are some examples of common purchases use cases.
products:
  - Data 360
release: "264"
---
# Purchases Filters

Here are some examples of common purchases use cases.

## Delayed Product Sales Orders

This filter finds individuals who made a purchase and have an order status of delayed.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Sales Order | Count | At Least | 1
- Sales Order Status | Is Equal To | Delayed

![Delayed Product Sales Orders Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/DelayedProductSalesOrders.png)

## Find Combined Purchases and Order Number

This filter looks for individuals who made purchases with a combined total greater than $1,000, their order numbers contained MARCH, and they self-identified their phone's contact point as based in New York City.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Sales Order | Count | At Least | 1
- Order Number | Contains | MARCH
- AND
- Grand Total Amount | Is Greater Than | 1000
    
    AND
- Contact Point Phone | Count | At Least | 1
- City Name | Is Equal To | New York City

![Find Combined Purchases and Order Number Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/FindCombinedPurchasesandOrderNumber.png)

## Combined Purchases and Order Start Date

This filter finds individuals who made a combined purchase greater than $1,000, have an order start date in March, and a contact point city equal to New York City.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Sales Order | Count | At Least | 1
- Grand Total Amount | Is Greater Than | 1000
- AND
- Order Start Date | Month Of Year | March
    
    AND
- Contact Point Phone | Count | At Least | 1
- City Name | Is Equal To | New York City

![Combined Purchases and Order Start Date Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/CombinedPurchasesandOrderStartDate.png)

## Gender, Sales Order, and Location

This filter finds males who spent more than $300 and have a location of New York or Boston.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Sales Order | Sum | Grand Total Amount | Is Greater Than | 300
- Grand Total Amount | Is Greater Than | 300
    
    AND
- Contact Point Phone | Count | At Least | 1
- City Name | Is In | New York, Boston
    
    AND
- Gender | Is Equal To | Male

![Gender Sales Order and Location Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/GenderSalesOrderandLocation1.png)

![
Alternative Example
](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Alternative Example

- Sales Order | Sum | Grand Total Amount | Is Greater Than | 300
- Grand Total Amount | Is Greater Than | 300
    
    AND
- Contact Point Phone | Count | At Least | 1
- City Name | Is In | New York
- OR
- City Name | Is Equal To | Boston
    
    AND
- Gender | Is Equal To | Male

## Order Number, Sales Store, and Subject Line Engagement in the Last 3 Days

This filter looks for customers who made a purchase in store number 1283, their order number contained 2020, and they clicked or opened an email with a subject line of NYC In Store Factory Refurbished Sale.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Sales Order | Count | At Least | 1
- Sales Store | Begins With | 1283
- AND
- Order Number | Contains | 2020
- AND
- Order Start Date | Last Number Of Days | 3
    
    AND
- Email Engagement | Count | At Least | 1
- Engagement Channel Action | Is In | Click, Open
- AND
- Subject Line Text | Is Equal To | NYC In Store Factory Refurbished Sales
- AND
- Engagement Date Time | Last Number Of Days | 3

![Order Number Sales Store and Subject Line Engagement Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/OrderNumberSalesStoreandSubjectLineEngagement.png)

## Purchases in the Last 30 Days by Gender

This filter finds individuals who aren’t male and made an order start date within the last 30 days.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Sales Order | Count | At Least | 1
- Order Start Date | Last Number Of Days | 30
    
    AND
- Gender | Is Not Equal To | Male

![Purchase by Gender Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/PurchasesintheLast30DaysbyGender.png)

## Previous Purchase but Not in the Last 30 Days by Gender

This filter finds individuals who aren’t male and made a purchase more than 90 days ago but not in the last 30 days.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Sales Order | Count | Is Equal To | 0
- Order Start Date | Last Number Of Days | 30
    
    AND
- Sales Order | Count | At Least | 1
- Order Start Date | Greater Than Number Of Days | 90
    
    AND
- Gender | Is Not Equal To | Male

## Purchase a Product in the Last 30 Days

This filter looks for customers who purchased at least two non-black hiking boots in the same order in the last 30 days.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Sales Order Product | Count | At least | 2
- Product Name | Is Equal to | Hiking Boots
- AND
- Product Description | Is Not Equal To | Black
- AND
- Order Start Date | Last Number of Days | 30

## Purchased a Product by Month

This filter looks for customers who purchased hiking boots or tents in May.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Sales Order Product | Count | At least | 1
- Product Name | Is In | Hiking Boots, Tents
- AND
- Order Start Date | Month Of Year | May

## Purchased a Product but Not Another Product

This filter looks for customers who purchased kayaks but no safety vests within a certain time frame.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Sales Order Product | Count | At least l 1
- Product Name | Is Equal To | Kayaks
- AND
- Order Start Date | Is Between | 2020-05-01 AND 2020-06-01
    
    AND
- Sales Order Product | Count | Is Equal To | 0
- Product Name | Is Equal To | Safety Vests
- AND
- Order Start Date | Is Between | 2020-05-01 AND 2020-06-01

#### See Also

- [_Salesforce Help_: Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&release=264.0.0&type=5 "Create, view, and manage data model objects (DMOs). DMOs are fundamental to Data 360. Familiarize yourself with the definitions, concepts, and resources related to DMOs before creating or working with them.")