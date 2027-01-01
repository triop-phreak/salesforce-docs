---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 185416471d1890098609ec109ed1b0032d560277a01736d96910f0defd9c39e6
title: Claim Check
collection: architect
version: next
locale: en-us
portal_url: https://docs.salesforce.com/architect/next/en-us/reference-diagrams/guides/claim-check.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/claim-check.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: f14f06c0b06413ba60b9a12f586854c54495ae01d645262b5407f7d26477ef28
products:
  - Reference Diagrams
  - Architect Site Content Repo
---
# Claim Check

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp" alt="claim check - shows an event being published when a record is modified. The message body of the event is stored in a separate data store while the header, which contains a claim check is passed onto a subscriber. The subscriber then uses the claim check to retrieve the message body when it's ready to process the information when necessary.">

## Description

This diagram shows the claim check pattern. This pattern publishes and event to an event bus when a record is modified. The message body of the event is stored in a separate data store while the header, which contains a claim check, is passed onto a subscriber. The subscriber then uses the claim check to retrieve the message body when it's ready to process the information.

## Downloadable Links

- [Lucid](https://lucid.app/lucidchart/editNewOrRegister/0699a470-11ca-4291-88d6-a6399142a1ca)
- [Image](https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp)
