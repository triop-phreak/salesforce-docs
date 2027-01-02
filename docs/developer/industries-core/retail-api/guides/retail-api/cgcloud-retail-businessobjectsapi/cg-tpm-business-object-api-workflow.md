---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcf69be4d20aa7fb6ee451e474eced206efd0814f73d72feb62ce2c3333fe414
title: Business Object API Workflows
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-retail-businessobjectsapi/cg-tpm-business-object-api-workflow.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-tpm-business-object-api-workflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1b4da5f102fcec7b69bee0fe3caac7b9867145a714e8e2202bba014cfb2589d
products:
  - Consumer Goods
---

# Business Object API Workflows

The following workflows are provided in the default configuration.

|**Workflow Name**|**Description**|
|-----------------|---------------|
|create|Creates promotions from simple promotion input. Can be also used to update promotions but all promotion required fields must be included in the promotion input.|
|copy|Copies the received Promotion|
|update|Updates promotion values from simple promotion input.|
|derive|Derives the received promotion to the target Account and Promotion Template|

