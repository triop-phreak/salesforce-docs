---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e851404e76a82b9b1f5425e0247b1225191619b14efc0a51450260d41465151f
title: Tooling API Changed Calls and Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_api_tooling_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_tooling_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c53e50177d59756305c4631d3935004cde18ac52c8518d7ed82aa125ca1792f5
description: These resources are new or have changes.
products:
  - Cross Cloud
release: "264"
---
# Tooling API Changed Calls and Resources

These resources are new or have changes.

## New REST Resources

Get Apex type information with the Apex Symbol API (Beta)

Make a GET request to the new `/services/data/v.XX.X/tooling/symbols` resource.

Retrieve compilation results for invalid Apex classes or triggers

Make a POST request to the new `/services/data/vXX.X/tooling/apexCompileResults` resource.

## Changed REST Resources

Filter Test Discovery API results by test level

Make a GET request to the existing `/services/data/vXX.X/tooling/tests` resource. The new query parameter is `testLevel`. It replaces the deprecated `showAllMethods` parameter, which is availabe only in API version 67.0 and earlier.