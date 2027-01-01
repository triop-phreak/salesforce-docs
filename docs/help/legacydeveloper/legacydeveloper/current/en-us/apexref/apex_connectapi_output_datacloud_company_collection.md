---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b5ff1c5e0628082ca3b67e4f4b48752af8e008aa5ede88fc77ef29d1a682d000
title: ConnectApi.DatacloudCompanies
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_datacloud_company_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_datacloud_company_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d8fd4f94be8a6ae53e7c75f01e90989100919cab7bc8bf5cd10fd954e03c5e8
description: Lists all companies that were purchased in a specific order, page URLs, and the number of companies in the order.
---
# ConnectApi.DatacloudCompanies

Lists all companies that were purchased in a specific order, page URLs, and the number of companies in the order.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| companies | [ConnectApi.DatacloudCompany](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_datacloud_company.htm#apex_connectapi_output_datacloud_company "Information about a Data.com company.") | A detailed list of companies that were part of a single order. | 32.0 |
| currentPageUrl | String | The URL for the current page of a list of companies. | 32.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 32.0 |
| previousPageUrl | String | The URL to the previous page of companies that were viewed before the current page. If this value is null, there’s no previous page. | 32.0 |
| total | Integer | The number of companies in the order. You can calculate the number of pages to display by dividing this number by your page size. The default page size is 25. | 32.0 |