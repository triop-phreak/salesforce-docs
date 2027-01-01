---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 624ac5a7210956528adc443c2104f03e535694a021bad86ff3abc7bacb89bee5
title: New Connect REST APIs in Unified Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_unified_catalog_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_unified_catalog_connect_api_resources.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3202ccacddd288ea724eda2201acce267e608bc9b9976197583c9cf1c2659c1
description: Learn more about the new resources available with Unified Catalog.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New Connect REST APIs in Unified Catalog

Learn more about the new resources available with Unified Catalog.

Create and update rules associated with decision tables

Make a POST request to the `/connect/service-automation/eligibility-rule` resource.

New request body: Eligibility Rule Input

New response body: Eligibility Rule

Get metadata details of a decision table based on the provided expression set ID, type, and qualification type

Make a GET request to the `/connect/service-automation/eligibility-rule-metadata` resource.

New response body: Eligibility Rule Metadata