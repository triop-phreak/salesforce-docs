---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c57a1c14cf80b7766ccd80b15ea10c3229ec5cb4383a9a92553f9e37dd7a9bb8
title: Using Order Management Plus Custom Adapters in Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_using_order_management_plus_custom_adapters_in_catalog_239784.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_using_order_management_plus_custom_adapters_in_catalog_239784.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d1484c6faa044ebb65b789b282f8b6480aded9b495f91ce01298d41d81c7193
description: Once a custom integration adapter or auto task implementation is deployed to Kubernetes, you can use it in the catalog.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Using Order Management Plus Custom Adapters in Catalog

Once a custom integration adapter or auto task implementation is deployed to Kubernetes, you can use it in the catalog.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note Before you deploy custom adapters, review this [important note on custom code security](https://help.salesforce.com/s/articleView?id=ind.iom_order_management_design_and_implementation_best_practices.htm&release=264.0.0&type=5 "When designing your Industries Order Management setup, or when troubleshooting a mature setup, consider the practices suggested on this page. These practices aren't strictly required, but are generally good ideas. If you already have a mature design that's working well, then you might not need these tips.").

Custom adapters must not do the following things:

- Use direct SQL queries to the Order Management Plus database. The Order Management Plus data fetching and manipulations are only allowed through the Order Management Plus core API.
- Create new Postgres schemes, tables, indexes, etc.
- Use the core Order Management Plus infrastructure services directly, such as Kafka, RabbitMQ, Riak, and Kubernetes API. The Order Management Plus core API is only allowed for communication with these services.

Spring Boot and Java are the only technologies allowed for custom adapter development.

- **[Use an Auto Task Implementation in the Catalog with OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_use_an_auto_task_implementation_in_the_catalog_with_om_plus_239796.htm&release=264.0.0&type=5)**  
    Set up a new auto task implementation on the Item Implementation page.
- **[Use a Callout in the Catalog with OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_use_a_callout_in_the_catalog_with_om_plus_239821.htm&release=264.0.0&type=5)**  
    Set up a new auto task implementation on the Systems page.