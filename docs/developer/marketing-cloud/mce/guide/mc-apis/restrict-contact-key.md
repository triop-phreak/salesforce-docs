---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0792be7cb542d5f82ee00f10cbf76803c506d1409eaf3743df00ea494615d64
title: POST /contacts/v1/contacts/actions/restrict?type=keys
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/restrict-contact-key.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_contacts/restrict-contact-key.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9762dd79f125ace39492c986735a6a0e02a7c864e3a247b552440b45b5937cf
products:
  - Marketing Cloud Engagement
---
# POST /contacts/v1/contacts/actions/restrict?type=keys

## Overview

Restricts processing for contacts identified by ContactKey values in the request. This operation runs asynchronously. Use the OperationID value returned to check the status of the delete.

## JSON Parameters

| Name   | Type  |          | Description                              |
| ------ | ----- | -------- | ---------------------------------------- |
| Values | array | Required | Array of contact key values to restrict. |
