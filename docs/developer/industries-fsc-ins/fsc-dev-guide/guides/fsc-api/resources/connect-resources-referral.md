---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bf34f37eeb044ef4b853ebef7df3d6c219d50fc9020f0295776260325d7be5e
title: Referrals (PUT)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-referral.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7cdc55871f4d190821429215b909ecf8f69d5ab11e47458a6f8185e0044e27d
products:
  - Financial Services
---

# Referrals (PUT)

Create a referral record or update an existing referral record. This API submits the referral through the context service, saves the changes, and returns the IDs of the created or updated records in the response.

## Resource


```nolang
/connect/referral-management/referrals
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/referral-management/referrals
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

67.0

## HTTP Methods

PUT

## Request Body for PUT


[Referral Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-referral-form-cnfg-input.md)

## Response Body for PUT

[Referral Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-form-cnfg.md)

