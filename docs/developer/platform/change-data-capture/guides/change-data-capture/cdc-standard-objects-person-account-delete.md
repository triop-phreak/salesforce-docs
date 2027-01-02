---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48bd3e38c76f69a800823a3ca28117204907c851a4eec985a416b6066a576ed5
title: Deleting a Person Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-standard-objects-person-account-delete.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-person-account-delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25c3846bb8b40b40c25ab2c87184345e87dec586e4fca980f066119e3b14dacf
products:
  - Salesforce Platform
---

# Deleting a Person Account

When deleting a person account, two change events are generated: one for the deleted account and one for the deleted contact. The change events don’t contain record fields. They contain only event header fields.

