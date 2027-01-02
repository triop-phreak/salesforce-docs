---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b2d5f58765d843d8d59c5a7ac5a4c3f6b2f52be5cde1d43f57b65a83846c0c6
title: Updating a Person Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-standard-objects-person-account-update.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-person-account-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1102d107b63c7c2bb72ea5f417334a51ade092dfaa89912ba0217da5ed62270
products:
  - Salesforce Platform
---

# Updating a Person Account

When updating a person account, two change events are generated, one for the account and one for the contact, regardless which fields changed. Salesforce always updates the LastModifiedDate system field in both the account and contact even if the field updated is only in one of the underlying records.

Because a person account corresponds to one account and one contact, the timestamp fields of the account and contact records must match. If an account-only field is updated, such as the Industry field, the account change event contains the changed field and the LastModifiedDate field. The contact change event contains only the LastModifiedDate field. If the updated field stems from a contact, or is a custom contact field, both change events contain all changed fields and the LastModifiedDate field. In particular, if a person account's first name or last name is modified, the corresponding field is included in both change events.

