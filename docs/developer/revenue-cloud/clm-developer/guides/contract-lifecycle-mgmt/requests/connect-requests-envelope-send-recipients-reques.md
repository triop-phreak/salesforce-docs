---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab3452eefa847daee99d67568b98214084c1c54303b848d5c9af45f8a655f009
title: Envelope Recipients Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-envelope-send-recipients-reques.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-envelope-send-recipients-reques.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03474cc9fa473916802f8af656824a04fd418761e497f39423ea3af9989e0ffd
products:
  - Salesforce Contracts
---

# Envelope Recipients Input

Input to get different recipients list.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`carbonCopies`|[Envelope Send ​Recipient​ Detail Request[]](connect-requests-envelope-send-recipient-detail-reques.md)|Carbon copy user details.|Optional|56.0|
|`certifiedDeliveries`|[Envelope Send ​Recipient​ Detail Request[]](connect-requests-envelope-send-recipient-detail-reques.md)|Certificate deliveries details.|Optional|56.0|
|`inPersonSigners`|[Envelope Send ​Recipient​ Detail Request[]](connect-requests-envelope-send-recipient-detail-reques.md)|In person signer details.|Optional|56.0|
|`signers`|[Envelope Send ​Recipient​ Detail Request[]](connect-requests-envelope-send-recipient-detail-reques.md)|Array of signer details.|Required|56.0|

