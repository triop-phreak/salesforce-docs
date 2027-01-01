---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98cbe8ab1aa02a06746a43ec4cd96b1996529227d1282bf61637ba6b85d932ce
title: Disable or Delete an Attribution Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_analytics_attrib_config_disable_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_attrib_config_disable_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a439d85b909fa96b1396898c6485be9456670609b9109d524cd814c33119b568
description: You can disable or delete an attribution configuration at any time.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Disable or Delete an Attribution Configuration

You can disable or delete an attribution configuration at any time.

When disabling or deleting an attribution configuration, keep these considerations in mind:

- Enabled attribution configurations show a status of Active.
- Disabled attribution configurations show a status of Inactive.
- Deleting a predefined attribution configuration removes the model from the Attributions tab. However, the objects created when the model was initially deployed aren’t deleted, and any gathered data is maintained.
- To recover a predefined attribution configuration that you deleted, you must redeploy attribution intelligence using the Salesforce Personalization attribution intelligence setup process. Redeploying attribution intelligence recreates the predefined attribution configurations. However, it doesn’t overwrite or delete any data previously gathered and stored by their data lake or data model objects.

To disable or delete an attribution configuration:

1. From the App Launcher, search for and select **Attributions**.
2. Locate the attribution configuration that you want to disable or delete.
3. From the menu, click **Disable** to disable the model, or **Delete** to delete it.

#### See Also

- [Create a Custom Attribution Configuration](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_attrib_config_custom_create.htm&release=264.0.0&type=5 "Instead of using the predefined attribution configurations, you can create your own custom attribution configurations using first-or last-touch models to better meet your needs. These custom configurations can help you evaluate how well your personalization decisions or strategies are working. By defining your own engagement signals and metrics, you can configure a two- to four-stage funnel stage configuration to track customer journeys from initial impression to conversion.")
- [Install a Personalization Pipeline Intelligence Dashboard](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_install_pers_pipeline_dashboard.htm&release=264.0.0&type=5 "Install the Personalization Pipeline Intelligence dashboard to view pipeline intelligence personalization metrics. You can install one pipeline intelligence dashboard in a data space.")