---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1546e212266a44edeb25d349ec847f2d84c9d05efb80c91120fb43093c65daae
title: Account Engagement Integration User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_integration_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_integration_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5cd6a931ff0ce6306a786a1e94e73b35f11eab8407a3b569eaedeaaa7c8e1a2
description: The integration user is an automatically provisioned user that connects to Salesforce to sync data. After a Salesforce admin completes Account Engagement setup, the integration user allows the two systems to sync.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Account Engagement Integration User

The integration user is an automatically provisioned user that connects to Salesforce to sync data. After a Salesforce admin completes Account Engagement setup, the integration user allows the two systems to sync.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

The Pardot Integration Connected App uses a secure authentication method that lets the Account Engagement application servers authenticate to Salesforce. The connected app contains the public half of a secure key pair provisioned for Account Engagement.

Here are a few things to note about the integration user.

- It’s named B2BMA Integration, with the username b2bmaintegration@<org-id>.ext. The profile and integration usernames both include B2BMA, but they aren’t related to B2B Marketing Analytics.
- It’s provisioned with the B2BMA Integration User profile, which grants the user permission to view and modify data that Account Engagement syncs with Salesforce.
- It doesn't use a standard Salesforce user license.
- It doesn’t have a password, and can’t log in to Salesforce directly.
- Changes that happen as the result of the Salesforce connector are attributed to the integration user. You can determine which updates to Salesforce objects are due to the integration, and which are due to user actions.
- The integration user authenticates to Salesforce via the Pardot Integration Connected App that is installed during setup.
- The integration user has campaign access but doesn’t require the Marketing User permission in Salesforce.

#### See Also

- [Configure the Connector User](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_connector_user_parent.htm&release=264.0.0&type=5 "The connector user is a user that facilitates data syncing. These tasks apply only to business units that aren’t using the Pardot integration user.")