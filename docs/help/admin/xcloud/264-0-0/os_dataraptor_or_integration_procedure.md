---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12e75fdbb7a62ec6127a7f2b0beaf7830049a0ececf22f8f28e1837204cff5b9
title: Omnistudio Data Mapper or Integration Procedure? (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_dataraptor_or_integration_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_or_integration_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11a992afd037a5e379d3b9f5b9838ba943c0f485576244c24164734d4ed58383
description: For the managed package runtime, Data Mappers read or write Salesforce SObject data or perform single-step data structure transformations. Integration Procedures can interact with many types of data, including REST APIs and Apex classes, and process it in multiple steps. For some use cases, a single Data Mapper is sufficient. Integration Procedures usually call one or more Data Mappers and are more flexible and powerful. Use these guidelines to help you determine which to build.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Data Mapper or Integration Procedure? (Managed Package)

For the managed package runtime, Data Mappers read or write Salesforce SObject data or perform single-step data structure transformations. Integration Procedures can interact with many types of data, including REST APIs and Apex classes, and process it in multiple steps. For some use cases, a single Data Mapper is sufficient. Integration Procedures usually call one or more Data Mappers and are more flexible and powerful. Use these guidelines to help you determine which to build.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Use a single Data Mapper if:

- You read data from SObjects or write data to SObjects, but not both.
- The SObjects you read from or write to have a defined relationship. For example, Accounts and Contacts have a relationship because a Contact can have an AccountId value.
- You only have to work with JSON or XML data. No SObjects are involved.
- You can perform any needed filtering, calculation, or reformatting of data values using one or a series of formulas.
- You can make any needed changes to the data structure by mapping input JSON nodes to output JSON nodes.
- You don't read from or write to CSV files, Apex classes, REST APIs, or external objects.
- You don't send email, merge lists, or handle errors.

Use an Integration Procedure if:

- You must both read from and write to one or more SObjects, which means you must call at least two Data Mappers.
- The SObjects you read from or write to have no defined relationship.
- Transforming your data can't be done using formulas alone. For example, different conditions determine whether some filtering or calculations are performed at all.
- JSON node mappings aren't straightforward or require a series of steps.
- You read from or write to multiple data source types, such as SObjects, CSV files, external objects, Apex classes, or REST APIs.
- You perform actions such as sending emails, merging lists, or handling errors.