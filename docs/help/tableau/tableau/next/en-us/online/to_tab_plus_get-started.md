---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 538972b7c4c8be157b522f787596b52f7d00f815cee7d79d57206e3f84822e90
title: Getting Started with Tableau+ Bundle
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/online/to_tab_plus_get-started.md
canonical_url: https://help.tableau.com/v0.0/online/en-us/to_tab_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e89c6132c6cf73ebafbc35cfcad44d575b4f31b8e5a92e17b4e4a99f945d39ae
description: Get started with Tableau+ Bundle features.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Getting Started with Tableau+ Bundle

Tableau+ Bundle is a comprehensive package tailored for wall-to-wall adoption of self-service, agentic analytics in Tableau Cloud and Tableau Next. It encompasses premium features tailored for larger or more complex deployments like Release Preview and up to 200 sites, premium AI functionality like Tableau Agent, and Premier Success for Tableau Cloud. With the Tableau+ Bundle, customers also get access to the world’s first agentic analytics platform, Tableau Next

Tableau+ Bundle includes some features that require configuration, and this topic describes what you need to do for each of them. Some are unique to the Tableau+ Bundle while others are shared with editions of Tableau Cloud. A few require configuration in Salesforce.

Initial steps depend on what type of customer you are:

- New Tableau customers
    
    As a new Tableau Cloud customer you should get familiar with Tableau Cloud before you explore the unique features of Tableau+ Bundle. See [Get Started](https://help.tableau.com/v0.0/online/en-us/to_get_started.htm) and [About Tableau+ Bundle](https://help.tableau.com/v0.0/online/en-us/to_tab_plus_features.htm) to begin, then follow the configuration steps below.
- Existing Tableau Cloud customers
    
    For existing Tableau Cloud customers who upgrade to Tableau+ Bundle, there is little to do regarding “migrating.” Your existing sites remain (there’s no need to “migrate” them), but unique Tableau+ Bundle features require some configuration.

## Configure Tableau Cloud and Salesforce for Tableau+ Bundle features

These Tableau+ Bundle features require configuration before you can use them:

- **Tableau Pulse**: [Set Up Your Site for Tableau Pulse](https://help.tableau.com/v0.0/online/en-us/pulse_set_up.htm) (**Note:** Be sure to enable Tableau Pulse summaries of key metrics, which is described in the same topic, here: [AI in Tableau for Tableau Pulse](https://help.tableau.com/v0.0/online/en-us/pulse_set_up.htm#tableau-ai).)
- **Tableau Studio (Tableau Agent in Authoring) in Tableau Desktop**: Turn on the Tableau Studio site setting and make sure users have a product key provisioned for Tableau Studio. For more information, see [Use Tableau Agent for Tableau Studio.](https://help.tableau.com/current/pro/desktop/en-us/tableau-studio-agent.htm)
- **Tableau Agent** in Prep, Catalog, and Web authoring: [Turn On AI in Your Tableau Cloud Site](https://help.tableau.com/v0.0/online/en-us/setup_tabAI_site_setting.htm) to enable Tableau Agent.
    
    This requires configuration on each Tableau Cloud site _and_ in a Salesforce org that has Einstein generative AI configured. It also requires a Data 360 instance.
    
    - A Data 360 instance is provided to Tableau+ Bundle customers who do not have one.
    - For those that do not have an Enterprise edition level or higher Salesforce org, one will be provided as part of Tableau+ Bundle.
- **Data 360** Configure Data 360 by setting up an admin user and turning Data 360 on: [Step 2: Set up a Data Cloud Architect User](https://help.tableau.com/v0.0/online/en-us/setup_tabAI_site_setting.htm#setup_dc_permissions).

The following features are not unique to Tableau+ Bundle but provide additional important functionality in your Tableau Cloud instance:

- **Data Management**: [About Data Management](https://help.tableau.com/v0.0/online/en-us/dm_overview.htm) (comes with one resource block. For more information, see [Resource Blocks](https://help.tableau.com/v0.0/online/en-us/to_resource_blocks.htm)).
- **Advanced Management**: [About Tableau Advanced Management on Tableau Cloud](https://help.tableau.com/v0.0/online/en-us/itm_intro.htm)
- **Tableau Cloud Manager (TCM)**: Manage up to 200 Tableau Cloud sites using TCM. Every site needs minimum capacity to run, so before you add sites, make sure your tenant has enough available capacity. Capacity increases with Creator licenses or Capacity-based Viewer Blocks. For more information, see [Site limits and capacity](https://help.tableau.com/v0.0/online/en-us/cloud_manager_sites.htm#site-limits) and [Use Tableau Cloud Manager](https://help.tableau.com/v0.0/online/en-us/cloud_manager_intro.htm).
- [Premier Success](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/): Get maximum value from Tableau with expert guidance and expedited support.
- [eLearning](https://www.tableau.com/learn/training/elearning): Learn Tableau on your own schedule using self-paced online courses.