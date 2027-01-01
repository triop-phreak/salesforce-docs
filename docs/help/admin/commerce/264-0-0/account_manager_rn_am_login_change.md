---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 366294790f2a098d0a671814814f5dd2e0c9e44fe4d850898d695c7646cb776c
title: Update Your Account Manager Login Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_am_login_change.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_am_login_change.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5abe5e065fa22dace8bb9eb14d51fabb65a6b127bb702cf53c171e65770115c
description: As part of the Account Manager infrastructure upgrade, Salesforce is updating the Uniform URL path and attribute values for the Account Manager login page. This change doesn’t affect the domain name. You can still use https://account.demandware.com/ to access Account Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Update Your Account Manager Login Experience

As part of the Account Manager infrastructure upgrade, Salesforce is updating the Uniform URL path and attribute values for the Account Manager login page. This change doesn’t affect the domain name. You can still use https://account.demandware.com/ to access Account Manager.

**When:** These changes will take effect with the July release of Account Manager.

**Why:** To make new security improvements, Account Manager is upgrading the underlying infrastructure for improved availability and flexibility. These updates are required for new infrastructure.

**How:** After the URL path is changed, saved links that include /dwsso/XUI/ in the path won't work. To update a saved browser link, replace `https://account.demanware.com/dwsso/XUI/` with `https://account.demanware.com/`. If you use attribute values in the Account Manager login page for automation or custom tools, note these changes. Make sure that your implementations are updated to prevent disruptions.

- User Name Field:
    - The attribute value for `id` is changing from `idToken2` to `username`.
    - To avoid any impact from this change, use the `placeholder` attribute, as its value remains unchanged.
- Password Field:
    - The attribute value for `id` is changing from `idToken2` to `password`.
    - To avoid any impact from this change, use the `placeholder` attribute, as its value remains unchanged.
- LOG IN Button:
    - The attribute value for `id` is changing.
    - To avoid any impact from this change, use the `value` attribute, as its value remains unchanged.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Account Manager's internal automation also uses the "placeholder" attribute.

#### See Also

- [Changes to the Account Manager for B2C Commerce Login UI page](https://help.salesforce.com/s/articleView?id=004576800&type=1&language=en_US)