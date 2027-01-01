---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dacaad109348764186a79e629c5c4b34d0607226756a73e88c797c6c5b5375bc
title: Metering and Throttling in Salesforce Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_metering_and_throttling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_metering_and_throttling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52fc0b83cb4978d79a69bf57247edb114b2c20a307bfca588f6c29d4ff064dfb
description: Metering measures resource utilization levels and throttling controls resource access and use based on defined rules.
products:
  - Salesforce Document Generation
release: "264"
---
# Metering and Throttling in Salesforce Document Generation

Metering measures resource utilization levels and throttling controls resource access and use based on defined rules.

## Metering

Metering measures the number of server-side documents that you generate hourly and daily. The default hourly and daily limits for processing server-side document generation requests can be found in [Document Generation Limitations](https://help.salesforce.com/s/articleView?id=ind.doc_gen_limitations_with_document_generation_two.htm&language=en_US).

## Throttling

Throttling maintains consistency and resilience of the server-side document generation service by managing incoming server-side document generation requests from multiple orgs. Throttling can also prevent service degradation caused by high volume of requests at peak hours by blocking requests that exceed the default limits. The request details are saved in the Document Generation Processes entity. You can retrieve the blocked requests and retry the server-side document generation.

## View Document Generation Requests

You can view the document generation requests and their status from the Document Generation Processes page.

Use this sample URL to view the Document Generation requests: `https://{{baseUrl}}/lightning/o/DocumentGenerationProcess/home`. Replace the base url with your org details.

Here's an example of the Document Generation Processes page. In this example, there are blocked document generation requests because the daily limit has been reached.

![List of Document Generation Requests and its Status](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/resources-product/images/doc_gen/doc_gen_document_generation_processes.png)

- **[Salesforce Document Generation Hourly and Daily Org Limits](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_hourly_and_daily_org_limits_eight.htm&release=264.0.0&type=5)**  
    The system applies limits to the number of server-side and client-side documents an org can generate hourly and daily.