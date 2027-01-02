---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 979621c416830f991eaa9b738d944e992bcd88ed2048e1e7d82af085ce9c818b
title: getRecordAlertsForPersonAccount(personId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/methods/apex-connectapi-recordalert-getrecordalertsforpersonaccount-1.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-recordalert-getrecordalertsforpersonaccount-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b55f902129f24b217c4c31178696511eb7d7fb4e3f55cd230f476ebe97992a47
products:
  - Financial Services
---

# `getRecordAlertsForPersonAccount(personId)`

Retrieve a list of active record alerts on person accounts.

## API Version

54.0

## Requires Chatter

No

## Signature

`public static ConnectApi.RecordAlertCollectionRepresentation getRecordAlertsForPersonAccount(String personId)`



## Parameters

- _personId_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The person account record ID.

## Return Value

Type: [`ConnectApi.RecordAlertCollection`](https://developer.salesforce.com/docs/industries/industries/output-classes/apex-connectapi-output-record-alert-collection.md)



