---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bcec4475db1d45b091329bddc08ba452f7e8eb83ff06e02fe2af05967e4751b
title: Changed APIs in Trade Promotion Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tpm_changed_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_changed_apis.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2577aa4cef346e306f4dc46b2ab1d606627122f9339bb65f0e7a043cf1c98c4
description: Do more with the changed APIs in v66 and later.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Changed APIs in Trade Promotion Management

Do more with the changed APIs in v66 and later.

Value of ID in Delete Promotion or Tactic APIs

When sending a request to a Delete Promotion or Tactic API, the value of the ID parameter must be only a number.

Date Validation Enhancement

A validation error with a 400 status code is returned if an API request includes an incorrect date in the payload.