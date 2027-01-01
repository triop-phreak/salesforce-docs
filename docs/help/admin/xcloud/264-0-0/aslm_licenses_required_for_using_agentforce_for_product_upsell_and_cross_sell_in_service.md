---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddbe848b450a248d55a73fe1ab2a80bf0fa4c97d0785cb747f3ee045094fb8be
title: Licenses Required for Using Agentforce for Product Upsell and Cross-sell in Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_licenses_required_for_using_agentforce_for_product_upsell_and_cross_sell_in_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_licenses_required_for_using_agentforce_for_product_upsell_and_cross_sell_in_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a651e07437889b8b7345a26ba65ddccbbf620c2db20d3fe537eebaefa3a49dd
description: Acquire and configure the necessary licenses to enable Agentforce for product upsell and cross-sell during service interactions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Licenses Required for Using Agentforce for Product Upsell and Cross-sell in Service

Acquire and configure the necessary licenses to enable Agentforce for product upsell and cross-sell during service interactions.

You must have the following licenses to enable this feature. Please check with your Account Executive to acquire any missing licenses.

- Industries Base License: An active license for one of the following industries clouds with Asset Service Lifecycle Management (ASLM) enabled:
    - Automotive
    - Communications
    - Manufacturing
- Agentforce for Industries Add-on: The specific Agentforce add-on license corresponding to your industry (for example, Agentforce for Communications, Agentforce for Manufacturing).
- Revenue Cloud Advanced:
    - Product Catalog Management: The Revenue Cloud Product Catalog Management (PCM) license is mandatory to retrieve product data and pricing.
    - Pricing Runtime: The Revenue Cloud Pricing Runtime license.
    - (Optional) Revenue Cloud Quoting: This license is required only if you intend to use Revenue Management for quote creation. You don’t require this if you are using standard quoting.

After the licenses are provisioned, you must assign the specific permissions to the relevant user personas.