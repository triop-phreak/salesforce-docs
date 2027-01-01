---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d9d66d706981d406f0e57526f97edda02667b8367bffc1e2ec53d08aa79301f
title: Digital Verification Setup Is Changed for Internal and Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lsc_patient_engagement_atm_digital_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_patient_engagement_atm_digital_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84ad5cd5efe83c1891ed2a1a55a791b84941e72b95824e05482a480b3a5e6cd8
description: Manage electronic signatures in Salesforce more efficiently by using Digital Verification. Previously, you had to configure a connected app for internal users. Starting in Winter '27, you don't need to configure a connected app or external client app for internal users. For portal users, you can now configure an external client app for Digital Verification.
products:
  - Cross Cloud
release: "264"
---
# Digital Verification Setup Is Changed for Internal and Portal Users

Manage electronic signatures in Salesforce more efficiently by using Digital Verification. Previously, you had to configure a connected app for internal users. Starting in Winter '27, you don't need to configure a connected app or external client app for internal users. For portal users, you can now configure an external client app for Digital Verification.

**Where:** This feature is available in Lightning Experience in Enterprise and Unlimited editions with the Life Sciences Advanced Therapy Management Add-On license.

**How:** From Setup, configure an external client app with the required OAuth settings. Then create an auth provider linked to it by using the Consumer Key and Consumer Secret, and create a named credential linked to the auth provider. Make sure that the community site is published and configured for headless login, and add the community site domain to Remote Site Settings.