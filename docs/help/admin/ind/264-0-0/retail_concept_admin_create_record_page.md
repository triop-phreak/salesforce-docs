---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ee155689d962005fb5e585059ee0634c1e97aa75a69189a68f115dcc324b1de
title: Create Consumer Goods Record Pages (Base Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_concept_admin_create_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_create_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2c06fc17f343a8a863cf05b3d1fc533653d90b26f96bdbeb155999e9b361b83
description: "You can create a custom record page in different ways: create it from scratch using a template, clone one of the default pages, clone one of your other custom record pages, or edit an existing page."
products:
  - Consumer Goods
release: "264"
---
# Create Consumer Goods Record Pages (Base Model)

You can create a custom record page in different ways: create it from scratch using a template, clone one of the default pages, clone one of your other custom record pages, or edit an existing page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The default record pages that are available with the Consumer Goods app are:

- Consumer Goods Visit Record Page
- Consumer Goods Assessment Task Record Page
- Consumer Goods Order Record Page
- Consumer Goods Promotion Record Page

These pages are available only if you’re using the Consumer Goods app. To create a similar experience in your customized app, create a record page and drag the standard Consumer Goods components. You can also clone these pages while creating a new record page to get a few components already added to new page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note

Create a record page for every custom object. Add the **Custom Object Task Details** component onto the page before you activate the page.

- **[Create a Visit Record Page (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_create_visit_record_page.htm&release=264.0.0&type=5)**  
    A visit record page allows your user to access visit related data.
- **[Create an Assessment Task Record Page (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_create_assessment_task_record_page.htm&release=264.0.0&type=5)**  
    An assessment task record page allows your user to access assessment task-related data.
- **[Create an Order Record Page (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_create_orders_record_page.htm&release=264.0.0&type=5)**  
    An order record page allows your user to access order-related data.
- **[Create a Promotion Record Page (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_create_promotions_record_page.htm&release=264.0.0&type=5)**  
    A promotion record page allows your user to access promotion-related data.
- **[Create a Custom Object Record Page (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_create_custom_object_record_page.htm&release=264.0.0&type=5)**  
    A custom object record page allows your user to access custom object-related data.
- **[Add a Signature Task Component to a Record Page (Base Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_add_signature_task_record_page.htm&release=264.0.0&type=5)**  
    The Record Signature component allows field reps to record a signature from a store manager during a visit.