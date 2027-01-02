---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6d1db922b02465079d98794c45648b4efd8ccc197fd57e05ec92e996f4f1bf1
title: Tenant Specific Endpoint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/c360-a-tenant-specific-endpoint.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-tenant-specific-endpoint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 725da2c32e37ba33e5a961e9af6f26356110868dbb696918898008f36f3ea6a0
products:
  - Data 360
---
# Tenant Specific Endpoint

The Tenant Specific Endpoint is a system-generated code in Data 360 that is used when creating data streams.

Your Tenant Specific Endpoint is auto-generated when setting up a Mobile or Web app connection. The Tenant Specific Endpoint is used when creating a data stream from the created mobile or web application. Your Tenant Specific Endpoint is how the Mobile and Web SDKs send data to Data 360. Note the location, as it must be provided to the client SDKs during configuration.

![Screenshot of an example Tenant Specific Endpoint](https://developer.salesforce.com/docs/media/data-cloud-int/TenantSpecificEndpoint.png)
