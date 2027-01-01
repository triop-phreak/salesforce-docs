---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58ea50ebfcfaa046d9468a39b76d4899494a949c7c118436064a75d3c4e9abce
title: Create Households for Person Accounts During Gift Entry
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fundraising_automate_household_gift_entry.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_automate_household_gift_entry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1907300edb75c2466e26352fee82db858ec6690ecf5e4d93051d297dc4bd527b
description: Add donors to households directly from the Gift Entry Grid or the Business Process API without building separate automation. Gift officers can reduce manual steps and keep donor data organized by creating households during gift entry. Partners can programmatically create households in bulk by using gift or commitment payloads. Donor records stay complete from the point of entry, immediately closing reporting gaps.
products:
  - Cross Cloud
release: "264"
---
# Create Households for Person Accounts During Gift Entry

Add donors to households directly from the Gift Entry Grid or the Business Process API without building separate automation. Gift officers can reduce manual steps and keep donor data organized by creating households during gift entry. Partners can programmatically create households in bulk by using gift or commitment payloads. Donor records stay complete from the point of entry, immediately closing reporting gaps.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Nonprofit Cloud with the Automatic Household Creation and Naming add-on.

**How:** In the Gift Entry Grid, select **Auto Create Household** when adding a person account as a donor. If the donor doesn't already belong to a household, Salesforce creates one and adds the donor to it during the gift entry process.

For programmatic processing, set the `shouldAutoCreateHousehold` parameter to `true` in the request payload when calling the /gifts or /commitments endpoints in the Business Process API. The API creates a household account, party relationship group, and account contact relationship for the specified donor.

#### See Also

- [_Salesforce Help_: Enable Fundraising in Nonprofit (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_enable_fundraising.htm&language=en_US)