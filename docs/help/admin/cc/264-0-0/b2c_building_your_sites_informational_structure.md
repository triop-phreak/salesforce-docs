---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d3753753948595f852629799869da2d6cc4d815dfafcdf9e2b232a339c81d5f
title: Build Your Site Structure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_building_your_sites_informational_structure.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_building_your_sites_informational_structure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e3e6cd9e3767c71cb7b8125ee7ee7700134134edd3d8b93f07bbdce757b9850
description: When building your B2C Commerce site, the order that you collect and generate the underlying product, content, and promotional qualifier information in matters. In general, create your catalog, product and pricing information first, and then create a marketing program to promote your products.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Build Your Site Structure

When building your B2C Commerce site, the order that you collect and generate the underlying product, content, and promotional qualifier information in matters. In general, create your catalog, product and pricing information first, and then create a marketing program to promote your products.

- Create the catalog and category structure, which determine site navigation.
- Create the product information.
    - Import or create product details, including:
        - Product details
            - Products
            - Product options
            - Variation attributes
            - Product sets
            - Bundles
        - Product attributes
        - Category assignments
        - Images
        - Inventory
    - Import or create the site content.
        - Text
        - Images
        - Links
        - Templates
    - Create the price books and assign prices to products.
- Create a marketing program.
    - Create promotional elements.
        - Qualifiers
            - Source codes and Source code groups
            - Customer groups
            - Coupons
        - Content slot configurations
            - Product
            - Category
            - Content Asset
            - HTML
        - Search sorting rules
    - Create promotions.
        - Promotion class: product, order, shipping
        - Compatibility: Exclusivity
        - Discounts
    - Create campaigns that contain:
        - Schedules
        - Customer groups
        - Source codes
        - Coupons
        - Experiences
            - Slot configurations: assign:
                - Slot context
                - Schedule
                - Customer groups
                - Rank
            - Promotions: assign:
                - Schedule
                - Customer groups
                - Source codes
                - Coupons
                - Rank
            - Sorting rules
                - Categories
    - Create A/B tests to test promotional elements that contain:
        - Customer groups
        - Experiences
            - Slot configurations: assign:
                - Slot context
                - Rank
            - Promotions: assign:
                - Rank
            - Sorting rules: assign:
                - Categories