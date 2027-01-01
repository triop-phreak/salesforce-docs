---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74fdaf0849d83e2ecf7195996f486e277343750ac4b0e3ed61b4a0424cef5cd6
title: Clone and Configure External User Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_exp_clone_and_configure_a_partner_community_user_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_exp_clone_and_configure_a_partner_community_user_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 757b4dd84de8afd82ef0d57bec6f9363b373a5345b71e2e578b7002974870b07
description: Clone standard profiles to give your partner and customer users a base identity tied to their respective licenses, before you layer on RCA or RCB access with custom Permission Sets.
products:
  - Revenue Cloud
release: "264"
---
# Clone and Configure External User Profiles

Clone standard profiles to give your partner and customer users a base identity tied to their respective licenses, before you layer on RCA or RCB access with custom Permission Sets.

The profile establishes the license type your external users will hold. That license type has to match the license type you select later when creating the Permission Set. A mismatch is a common, silent point of failure, because Permission Sets are license-scoped. If you support both Partner Community and Customer Community Plus users, repeat these steps to create a separate profile for each license.

1. From Setup, in the Quick Find box, search for and select **Profiles**.
2. Next to the standard profile you want to base your external profile on (for example, Partner Community User or Customer Community Plus User), click **Clone**.
3. Enter a name (for example, Partner Community User) and save.
4. Click **Edit** next to the cloned profile.
5. Leave the Revenue Cloud object and system permissions on this profile at their defaults, because you grant the exact permissions through the custom permission set in the next step. Keeping Revenue Cloud access out of the base profile makes it easier to reuse this profile for external users who don't need it.
6. Save your changes.