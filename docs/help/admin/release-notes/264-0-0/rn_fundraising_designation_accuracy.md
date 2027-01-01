---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5778ee7d4c1ba23307a580c88ff2b1e4b6100b5c3c79153e957e3fb6b2119f47
title: More Accurate Gift Designation Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fundraising_designation_accuracy.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_designation_accuracy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbc6a22b476e7bfc579caf87f109906f84a64595aaca3c4de49b10f0ee032478
description: Distribute gift amounts across designations more accurately, even for large or complex gifts. Rounding errors that caused incorrect designation of dollar amounts no longer occur. Updated entry pages also clarify which value drives each designation.
products:
  - Cross Cloud
release: "264"
---
# More Accurate Gift Designation Calculations

Distribute gift amounts across designations more accurately, even for large or complex gifts. Rounding errors that caused incorrect designation of dollar amounts no longer occur. Updated entry pages also clarify which value drives each designation.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Nonprofit and Agentforce Education where Fundraising is enabled.

**When:** This feature is available starting the week of November 16, 2026.

**Who:** Users with the FundraisingAccess permission set can use Agentforce Nonprofit. To use Fundraising with Agentforce Education, turn on Fundraising in Agentforce Education, and then create and assign a permission set to your users.

**Why:** Gift designation percentage fields previously supported only 3 decimal places. When splitting a gift across multiple designations, this limited precision caused rounding errors that produced incorrect dollar amounts. For example, a $205,000 gift split three ways produced designation amounts off by more than a dollar. Gift designation percentage fields now support up to eight decimal places on designation management components and custom interfaces. The increased precision reduces rounding errors when Salesforce calculates designation amounts.

#### See Also

- [_Salesforce Help_: Gift Designations in Nonprofit (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_manage_designations.htm&language=en_US)
- [_Salesforce Help_: Gift Designations in Education (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_manage_designations.htm&language=en_US)
- [_Salesforce Help_: Add a Designation to a Gift Transaction in Nonprofit (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_add_designation_to_gift_transaction.htm&language=en_US)
- [_Salesforce Help_: Add a Designation to a Gift Transaction in Education (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_add_designation_to_gift_transaction.htm&language=en_US)
- [_Salesforce Help_: Create a Gift Entry in Nonprofit (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_create_a_gift_entry_parent.htm&language=en_US)
- [_Salesforce Help_: Create a Gift Entry in Education (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_create_a_gift_entry_parent.htm&language=en_US)
- [_Salesforce Help_: Considerations for Gift Processing in Nonprofit (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_considerations_for_gift_processing.htm&language=en_US)
- [_Salesforce Help_: Considerations for Gift Processing in Education (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_considerations_for_gift_processing.htm&language=en_US)