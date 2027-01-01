---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb9f10084b368984601402486be9f71f21a53a9629af005e0ad4cc2ab2bb7672
title: Configure and Unpause the Salesforce Connector (v2)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_v2_setup_add_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_v2_setup_add_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7356afd4682b7cf2fba0ef96630b77eb88b60ed5bba50d13c6baeda0eacaf8f
description: Version 2 of the Salesforce connector is created in a paused state. An Account Engagement admin must configure the connector and unpause it to begin syncing data.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Configure and Unpause the Salesforce Connector (v2)

Version 2 of the Salesforce connector is created in a paused state. An Account Engagement admin must configure the connector and unpause it to begin syncing data.

1. Open the Salesforce Connector page.
    - In Account Engagement, select **Admin** and then select **Connectors**. Click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) next to the Salesforce Connector, and select **Edit**.
    - In the Lightning app, select **Account Engagement Settings** and then **Connectors**. Click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) next to the Salesforce connector, and select **Edit Settings**.
2. Review your connector settings.
    
    The connector uses the integration user to sync. If you want to sync selected records, change the connector user to a user with the appropriate permissions or set up Marketing Data Sharing before unpausing.
3. To begin syncing, click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png), and then select **Unpause**.

#### See Also

- [Account Engagement Integration User](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_integration_user.htm&release=264.0.0&type=5 "The integration user is an automatically provisioned user that connects to Salesforce to sync data. After a Salesforce admin completes Account Engagement setup, the integration user allows the two systems to sync.")
- [Salesforce Connector Settings](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_settings_reference.htm&release=264.0.0&type=5 "These settings are available when adding or editing the Salesforce connector.")