---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53de0f22227174b84fbd7a79d7c52eb971460f95f51aeff96161c6678e2ec3ac
title: Allow Fundseekers to Submit Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ofm_allow_submit_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ofm_allow_submit_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 216499e5991c9651c65407d6206971313bba09dcba8676f111893f6c249ce3d9
description: Configure sharing settings so that fundseekers can submit applications.
products:
  - Nonprofit
release: "264"
---
# Allow Fundseekers to Submit Applications

Configure sharing settings so that fundseekers can submit applications.

- **[Give Access to Submit Applications](https://help.salesforce.com/s/articleView?id=sfdo.ofm_allow_submit_apps.htm&release=264.0.0&type=5)**  
    To submit an application, fundseekers need Read access to their User record in order to transfer ownership from the site user to a default internal user. This allows fundseekers to view their submitted application.

## Give Access to Submit Applications

To submit an application, fundseekers need Read access to their User record in order to transfer ownership from the site user to a default internal user. This allows fundseekers to view their submitted application.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/images/icon_note.png)

Note Every org is unique, and giving Public Read Only access on the User object’s default external access may expose fields and data you otherwise would not want visible to site users. We recommend testing in a Sandbox org first.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/setup.png), then click **Setup**.
2. Enter Sharing in the Quick Find Box, then click **Sharing Settings**.
3. Click **Edit**.
4. Select **Public Read Only** as the Default External Access on the User object.
5. Click **Save**.