---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 787015f27072a926fbe95dbb8f2429bcdd46562b1dcd3c3318f2d57f9df25eae
title: New and Changed Connect REST APIs in Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_loyalty_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_connect_api_resources.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dde2c26f12ee96dfe1467c9a76a55b805ba81dda188cbd7125442bb758c6b86b
description: Learn more about the new and changed resources available with Loyalty Management and Global Promotions Management.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Connect REST APIs in Loyalty Management

Learn more about the new and changed resources available with Loyalty Management and Global Promotions Management.

Enroll a customer in an eligible promotion

Make a POST request to the `global-promotions-management/promotion-enrollments` resource.

New request body: Enrollment Input

New response body: Promotion Enrollment

## Updated Connect REST API Resource

Get a list of eligible promotions for a cart

Make a POST request to the `global-promotions-management/eligible-promotions` resource.

New response body: Enrollment Details

## Changed Connect REST API Request Body

Loyalty Engine Run Settings Representation

This request body of the Transaction Journals Simulation API has this new property.

`viewType`—Specifies the level of detail to be returned in the simulation results. Valid values are DetailedView and SummaryView.