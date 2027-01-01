---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6826e3dcade7a194427f1a9e045f2f6fe2f72c6855690970c8beadd50f0f171b
title: Automatically Credit Gifts to Household Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fundraising_auto_household_soft_credits.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_auto_household_soft_credits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 279c7fc65292c91bb330ab963dd52dc2466436e59f89a437fe6948b09e14cc04
description: Recognize every family member's philanthropic influence by generating Gift Soft Credit records for eligible household members after one member makes a gift. Automatic household soft crediting eliminates the manual, error-prone process of researching and crediting household members for each gift. Instead of spending several minutes per gift on manual searches and record creation, automatically create soft credits the moment a gift transaction saves. Automatic crediting delivers consistent soft credits, complete donor recognition, and accurate household giving reports without manual effort.
products:
  - Cross Cloud
release: "264"
---
# Automatically Credit Gifts to Household Members

Recognize every family member's philanthropic influence by generating Gift Soft Credit records for eligible household members after one member makes a gift. Automatic household soft crediting eliminates the manual, error-prone process of researching and crediting household members for each gift. Instead of spending several minutes per gift on manual searches and record creation, automatically create soft credits the moment a gift transaction saves. Automatic crediting delivers consistent soft credits, complete donor recognition, and accurate household giving reports without manual effort.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Nonprofit Cloud.

**When:** This feature is available starting the week of December 7, 2026.

**Who:** Admins of Nonprofit Cloud can set up automatic household soft credits.

**How:** In Setup, search for Fundraising. Under Fundraising Settings, select **Soft Credits**. Turn on **Automatic Household Soft Credits**. To assign an automatic household soft credit role to household members, select an option from the **Role** list. The role field defaults to "Household Member". To exclude household members from soft crediting, define an Exclusion Formula to prevent credits for specific members. For example, exclude minors with Account.Age\_\_pc < 18, or exclude deceased members with SBLANK({​Account.PersonDeceasedDate}) == "false".

You can save a Gift Transaction with a household account or a Person Account household member. This action automatically creates soft credit records for other eligible household members. If you later change the donor field to a donor who is part of another household, the system keeps the original soft credits. If you change the donor to another household member, the system removes the soft credit previously assigned to that new donor.