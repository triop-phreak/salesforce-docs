---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab8c1df6785a6bf1d46297cfd895ebe2e5ab670380f859048babe28ca0a2313f
title: Experimentation Assignment API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/experimentation-assignment-api/experimentation-api-reference.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/experimentation-api-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f62f36f74b06dff3fe64bdf77dbed5d931d457f1eaab828a99acfdb9c4e79fe
products:
  - Salesforce Personalization
---
# Experimentation Assignment API

Use the Experimentation Assignment API to request experiment cohort assignments for your users based on data from Salesforce Data 360.

## Base URI

`https://{tenantSpecificEndpoint}`

Replace `tenantSpecificEndpoint` in the base URI with the Tenant Specific Endpoint of your Data 360 tenant before adding this code to your Sitemap. To find your Tenant Specific Endpoint, see [_Data 360 Integration Guide_: Share Ingestion API Developer Information](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-developer-required-information.html).

## Supported Operations

| Supported Operation           | HTTP Method | URI                                            |
| ----------------------------- | ----------- | ---------------------------------------------- |
| Request experiment assignment | `POST`      | `/experimentation/v1/authenticated/assignment` |
