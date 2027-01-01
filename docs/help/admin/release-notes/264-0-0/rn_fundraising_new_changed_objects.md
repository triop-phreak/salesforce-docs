---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfd5ae6b74327d800b29002f0150a027daf9fab76e7c0e48fb234c04e72143b0
title: New and Changed Objects for Fundraising
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fundraising_new_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_new_changed_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b33bd6ae89f3544e8ac7a04cef2b98c3fde9fd7aa8a01ac50f71d0afa2ecc75
description: Do more with the new and updated Fundraising objects.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Objects for Fundraising

Do more with the new and updated Fundraising objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note If you're an existing customer and you don't see the new or changed fields, ask your Salesforce admin to add the fields in the page layout of the respective objects.

## New Objects

Define the automation that controls household naming and greetings

Use the new HouseholdNamingConfig object.

## Changed Objects

Exclude a person account from automatic household naming and greetings

Use the new IsExclFrHshldAutoNaming field on the existing AccountContactRelation object.

Set the order of household members in household naming

Use the new HouseholdAutoNamingSequence field on the existing AccountContactRelation object.

Exclude a household account from automatic naming and greeting updates

Use the new IsExclFrHshldAutoNaming field on the existing PartyRelationshipGroup object.

Create a household automatically for a donor without an existing household

Use the new IsAutoCreateHousehold field on the existing GiftEntry object.

Identify the origin of a gift soft credit, such as a household relationship

Use the new SoftCreditSource field on the existing GiftSoftCredit object.

Track the total value of hard credits and soft credits for household members

Use the new TotalHouseholdCreditsAmount field on the existing DonorGiftSummary object.

Exclude household accounts from soft credit creation with a boolean formula

Use the new HshldSoftCreditExclFormula field on the existing FundraisingConfig object.

Sync a custom account field with the primary household account lookup

Use the new PrimaryHouseholdField field on the existing HouseholdUiConfiguration object.