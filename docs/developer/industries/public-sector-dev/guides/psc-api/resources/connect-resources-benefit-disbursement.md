---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 995440dd13a96b2439fb3ea1c9033c7af769365e07a8da2d0792794a546d1a2c
title: Benefit Disbursements (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-benefit-disbursement.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-benefit-disbursement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fef2c2b64250a7eabc5c44c2185bcc85621e6130d1d931340bd8bc5118dd629e
products:
  - Public Sector
---

# Benefit Disbursements (POST)

Create benefit disbursements for a benefit session to disburse benefits to participants enrolled in the benefit session.

## Resource


```nolang
/connect/benefit-assignment/${benefitAssignmentId}/benefit-disbursements
```

## Resource Example


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/benefit-assignment/0nDxx0000000001EAA/benefit-disbursements
```

## Available Version

58.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

[Benefit Disbursements for Benefit Session Input](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-benefit-disbursements-for-benefit-session-input.md)

## Response Body for POST

[Generic Output](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-generic-output.md)

