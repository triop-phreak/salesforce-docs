---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d61f935db0311454c84a85061d43b10ca20832e28e934f196bd8d749a172790f
title: Authenticate Punchout Web Pages Effortlessly Using Associate SSO Tokens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_pos_sso_punchout.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_sso_punchout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 452a1ea017ccd4c340650df47698511bc94da59cb5e8895f72396b18a91b3f36
description: Configure store settings so that logged-in store associates automatically carry their authentication state into Punchout URLs. Choose between Salesforce site redirection or passing access tokens in headers for external merchant sites. Your associates get fast, frictionless access to case pages, order histories, and external web resources without additional login steps.
products:
  - Cross Cloud
release: "264"
---
# Authenticate Punchout Web Pages Effortlessly Using Associate SSO Tokens

Configure store settings so that logged-in store associates automatically carry their authentication state into Punchout URLs. Choose between Salesforce site redirection or passing access tokens in headers for external merchant sites. Your associates get fast, frictionless access to case pages, order histories, and external web resources without additional login steps.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Store Management | Store Settings | Advanced | Punchout Configurations**. Create a Punchout record. Enter the PunchOut URL and set the **Authenticate punchout as**:

- **Associate – Salesforce Site**: Logs in the associate to a PunchOut hosted on a Salesforce Lightning web component, but not on an Experience Cloud site.
- **Associate – External Site**: Sends the associate’s SSO access token as a request header to a PunchOut hosted outside Salesforce.
- **None**: The default for all PunchOuts that existed before this feature.

![The Authenticate punchout as options for a PunchOut configuration in CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/rn_comm_pos_sso_punchout_authenticate_as.png)

#### See Also

- [_Salesforce Help:_ Set Up an Associate PunchOut for Point of Sale (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_punchout_associate.htm&language=en_US)
- [_Salesforce Help:_ Supporting PunchOut Webpages on POS App (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_punchout_webpages.htm&language=en_US)