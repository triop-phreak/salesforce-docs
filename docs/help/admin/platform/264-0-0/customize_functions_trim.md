---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2e3fc5540d155798c339256fe3e388312825a0fced811c63c0a631d7ace7099
title: TRIM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_trim.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_trim.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fc55530f7c68ccb1645eea7612d635fce11e63d34fabad9d5720e1a72d53994
description: Removes the spaces and tabs from the beginning and end of a text string.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# TRIM

Removes the spaces and tabs from the beginning and end of a text string.

## Use

`TRIM(text)` and replace text with the field or expression you want to trim.

![Formula Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Formula Example `TRIM(LEFT(LastName,5))& "-" & RIGHT(FirstName, 1)` returns a network ID for users that contains the first five characters of their last name and first character of their first name separated by a dash.