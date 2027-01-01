---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a29417a083b72a25f35a98cce1b207275bf0b810a9154b49204677507784488
title: Conceal Personal Information Fields from Guest Users (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_experiences_conceal_pii_guests.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_conceal_pii_guests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4143d707de9d05faad5c98e802114a61db52ec8df6762e07940ce7498a8fc8af
description: Set field visibility for guest users without affecting your settings for other external users. Turn on Independent Guest Field Masking to hide certain fields specifically from guest users. This update adds a new Guest_PersonalInfo_EPIM field set so that you can secure guest-facing fields without changing what portal users see.
products:
  - Cross Cloud
release: "264"
---
# Conceal Personal Information Fields from Guest Users (Release Update)

Set field visibility for guest users without affecting your settings for other external users. Turn on Independent Guest Field Masking to hide certain fields specifically from guest users. This update adds a new Guest\_PersonalInfo\_EPIM field set so that you can secure guest-facing fields without changing what portal users see.

**Where:** This change applies to [Aura, LWR, and Visualforce sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) accessed through Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

**When:** Salesforce enforces this update in Spring ’27. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com/), search for your My Domain name or instance, and click the maintenance tab.

**Why:** With this update, the personally identifiable information (PII) that unauthenticated external users (guest users) see is governed by the new Guest\_PersonalInfo\_EPIM field set instead of the shared PersonalInfo\_EPIM field set. Guest masking is decoupled from portal-user masking so that you can choose exactly which user fields are concealed from different types of external users.

Authenticated external users (portal users) remain governed by the PersonalInfo\_EPIM field set.

Guest users typically require fewer user fields than authenticated portal users. With a dedicated guest user field set, you can conceal more PII from guests while the portal-user experience remains unchanged.

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Conceal Personal Information Fields from Guest Users, follow the testing and activation steps.

To turn on Independent Guest Field Masking, you must first turn on EPIM and Digital Experiences.

#### See Also

- [_Salesforce Help_: Configure Independent Guest Field Masking](https://help.salesforce.com/s/articleView?id=platform.users_personal_info_guest_field_sets.htm&language=en_US)