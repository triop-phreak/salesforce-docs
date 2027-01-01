---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cd959189022b09656fe49f2a709f5fd4386554446198763f632c2bf961f0588
title: distanceBetween(lat1Deg, lon1Deg, lat2Deg, lon2Deg, distanceUnit)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_distancebetween.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_distancebetween.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1dba91cf432a152ef23184c6fe31e6c658dc02eab730ecd460a196aa7ce5b0ab
description: Returns a decimal value, which is the distance between the first and the second locations whose geographic coordinates are passed as parameters to the distanceBetween function. The unit of the distance can be kilometers or miles based on the value of the distanceUnit parameter.
products:
  - Consumer Goods
release: "264"
---
# distanceBetween(lat1Deg, lon1Deg, lat2Deg, lon2Deg, distanceUnit)

Returns a decimal value, which is the distance between the first and the second locations whose geographic coordinates are passed as parameters to the distanceBetween function. The unit of the distance can be kilometers or miles based on the value of the distanceUnit parameter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- lat1Deg: The decimal value representing latitude in degrees (-90 to 90) of the first location.
- lon1Deg: The decimal value representing longitude in degrees (-180 to 180) of the first location.
- lat2Deg: The decimal value representing latitude in degrees (-90 to 90) of the second location.
- lon2Deg: The decimal value representing longitude in degrees (-180 to 180) of the second location.
- distanceUnit: An optional parameter of String type. If the distanceUnit parameter is set to miles, the distance between the two locations is calculated in miles. Otherwise, the distance between the two locations is calculated in kilometers.

## Returns

A decimal value.

## Sample Usage

Utils.distanceBetween(35.1495,90.0490,33.7490,84.3880,"miles")