---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3b2ceb96390afb13d3d694e52b4654ebdffefbd0d4cc563de8f87655db2fa2f
title: getRecordAlertsForFinancialAccount(financialAccountId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/methods/apex-connectapi-recordalert-getrecordalertsforfinancialaccount-1.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-recordalert-getrecordalertsforfinancialaccount-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa5a238ecaf278bc39c5c3c82249967359a4026585c6b6dea6f89e890ec7bd80
products:
  - Financial Services
---

# `getRecordAlertsForFinancialAccount(financialAccountId)`

Retrieve a list of active record alerts on financial accounts.

## API Version

54.0

## Requires Chatter

No

## Signature

`public static ConnectApi.RecordAlertCollectionRepresentation getRecordAlertsForFinancialAccount(String financialAccountId)`



## Parameters

- _financialAccountId_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The financial account record ID.

## Return Value

Type: [`ConnectApi.RecordAlertCollection`](https://developer.salesforce.com/docs/industries/industries/output-classes/apex-connectapi-output-record-alert-collection.md)



