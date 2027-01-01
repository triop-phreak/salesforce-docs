---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8198276f9e8587edb52090b08dcfed666edba88e2d2e6941dc8b8e4bfa3d409
title: Automate Household Creation for Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fundraising_automate_household_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_automate_household_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 723d2ac193de36eafa57ca13f66415611d9b0f3588994f78dbebe48bb6183232
description: Define your own conditions for automating household creation without building custom code. The Create Households for Person Accounts invocable action gives you control over when to create household accounts, party relationship groups, and account contact relations. A mapped lookup field relates each person account to its primary household and stays in sync as membership changes.
products:
  - Cross Cloud
release: "264"
---
# Automate Household Creation for Person Accounts

Define your own conditions for automating household creation without building custom code. The Create Households for Person Accounts invocable action gives you control over when to create household accounts, party relationship groups, and account contact relations. A mapped lookup field relates each person account to its primary household and stays in sync as membership changes.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Nonprofit Cloud with the Automatic Household Creation and Naming add-on.

**When:** This feature is available starting the week of November 2, 2026.

**Who:** Admins of Nonprofit Cloud can set up automatic household creation.

**Why:** Household field mapping makes sure that:

- Each person account links directly to its primary household for easier reporting.
- The mapped field updates automatically when account contact relationships change.
- Reporting gaps close without manual data entry or custom automation.

**How:** In Setup, search for household and select **Household Automation**. Turn on **Automatic Household Creation**. To assign a record type to households created by the action, from the Household Account Record Type section select a record type. Then, to complete automation setup, add the Create Households for Person Accounts invocable action to a flow, or call it from Apex or REST API.

To keep the household lookup in sync, turn on **Automatic Primary Household Lookup Assignment**. From the Primary Household Lookup Field, select a custom lookup field. Going forward, when account contact relationships change, the primary household lookup automatically updates affected person accounts. Previous changes to account contact relationships are not updated.

#### See Also

- [_Salesforce Help_: Create Households Automatically (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_create_households_automatically.htm&language=en_US)
- [_Salesforce Help_: Automatically Sync the Primary Household Field for Person Accounts (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_primary_household_synchronization.htm&language=en_US)