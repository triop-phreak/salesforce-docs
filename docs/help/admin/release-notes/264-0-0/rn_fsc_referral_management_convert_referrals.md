---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f49bee181b3fdc47b86f6829c8f7dfa53e7ca27346956f5e414b9917fa40a85
title: Convert Referrals into Opportunities, Accounts, Contacts, or Leads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fsc_referral_management_convert_referrals.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_referral_management_convert_referrals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3adb18a9eb680942c810c5b3d701743c154c7e64e813cbe7e36b8ae547100e4
description: Retain referral context across converted records by carrying essential client and prospect details forward automatically. Map standard and custom fields of the Referral object to target records during intake configuration so that relationship history transfers to the converted records. Eliminating manual data re-entry equips downstream specialists for immediate, informed client outreach.
products:
  - Cross Cloud
release: "264"
---
# Convert Referrals into Opportunities, Accounts, Contacts, or Leads

Retain referral context across converted records by carrying essential client and prospect details forward automatically. Map standard and custom fields of the Referral object to target records during intake configuration so that relationship history transfers to the converted records. Eliminating manual data re-entry equips downstream specialists for immediate, informed client outreach.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited Editions with Financial Services Cloud.

**Why:** Referrals convert faster when specialists have complete relationship context and qualification history. Mapping standard and custom fields of the Referral object make sure that critical client details carry over during the handoff to specialists.

**How:** From Setup, in the Quick Find box, enter Intelligent Referral Management, and then select **Referral Intake Configurations**. Click **New Intake Configuration**, and use the field-mapping step to match source Referral fields to target fields on Account, Contact, Opportunity, or Lead records.

#### See Also

- [_Salesforce Help:_ Map Referral Fields](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_map_referral_fields.htm&language=en_US)