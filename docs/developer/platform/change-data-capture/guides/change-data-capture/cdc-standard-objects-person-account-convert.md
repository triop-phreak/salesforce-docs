---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d01a0bb27ad6048d68951799323c98004ccec324fcf86f800aa55665ebe2ef4d
title: Converting an Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-standard-objects-person-account-convert.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-person-account-convert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11c4772a4387af8c0edf4afe69abbc1c906245de9b950a99843505c58b9fa3d2
products:
  - Salesforce Platform
---

# Converting an Account

If a person account is converted to a business account through the API by modifying the record type ID, a change event for the account is generated. This change event contains the new record type ID of the account.

Conversely, if a business account is converted to a person account, a change event is generated for the account with the new record type ID.

