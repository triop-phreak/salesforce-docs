---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10d616f95b66284665d407b53d9554c5c7b63effac6261243886da12162f7611
title: Decisioning API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/decisioning-api/decisioning-api-reference.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/decisioning-api-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97acb08f551120a85935c0e904edb0b6ccd406175f1c1140358257361c01f138
products:
  - Salesforce Personalization
---
# Decisioning API

Request personalized content for data derived from Salesforce Data Cloud.

## Base URI

`https://{tenantSpecificEndpoint}`

Replace `tenantSpecificEndpoint` in the base URI with your Data Cloud tenant’s Tenant Specific Endpoint before adding this code to your Sitemap. To know how to retrieve your Tenant Specific Endpoint, see [Share Ingestion API Developer Information](https://help.salesforce.com/s/articleView?id=sf.c360_a_developer_required_information.htm).

## Supported Operations

| Supported Operation     | HTTP Method | URI                          |
| ----------------------- | ----------- | ---------------------------- |
| Request personalization | `POST`      | `/personalization/decisions` |
