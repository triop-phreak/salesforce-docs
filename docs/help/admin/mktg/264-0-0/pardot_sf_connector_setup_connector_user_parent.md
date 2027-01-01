---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70916a3d66c0176e0ebce0190b179d42c35714cdcb4c39e52f72734cb9490052
title: Configure the Connector User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_connector_user_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_connector_user_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18d60991e8a99dfa48e8f93141c5ba4e1d4c6a3f398f8b941ab1b25e9891f1c7
description: The connector user is a user that facilitates data syncing. These tasks apply only to business units that aren’t using the Pardot integration user.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Configure the Connector User

The connector user is a user that facilitates data syncing. These tasks apply only to business units that aren’t using the Pardot integration user.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

- **[Assign the Connector User Permission Set](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_prepare_connector_user.htm&release=264.0.0&type=5)**  
    After the Account Engagement package is installed in your Salesforce org, you grant the connector user the Account Engagement Connector User permission set.
- **[Assign Object Permissions to the Connector User](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_add_connector_permissions.htm&release=264.0.0&type=5)**  
    Because of Salesforce security restrictions, an admin must manually configure your connector user’s permissions for Salesforce standard objects. These objects aren’t covered by the Pardot Connector User permission set. This step applies only to Account Engagement business units with Salesforce connector v1, or business units using Marketing Data Sharing.

#### See Also

- [Account Engagement Integration User](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_integration_user.htm&release=264.0.0&type=5 "The integration user is an automatically provisioned user that connects to Salesforce to sync data. After a Salesforce admin completes Account Engagement setup, the integration user allows the two systems to sync.")