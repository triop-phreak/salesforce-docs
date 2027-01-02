---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c47a8305ae3772193d10c8e60ab915709b711bc91f9b52b793179822159ac2aa
title: Getting Started with Tableau Cloud+
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/to_tab_cloud_plus_get-started.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/to_tab_cloud_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8674b7da8b6d5e924e5524e868c96c0034720d55277c803ef3c747b1f6cbbab
description: Get started with Tableau Cloud+ edition features.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Getting Started with Tableau Cloud+ Edition

Tableau Cloud+ edition is available for Tableau Cloud. It is tailored for wall-to-wall adoption of AI-powered, self-service analytics. It encompasses premium features tailored for larger or more complex deployments like premium AI functionality with Tableau Agent, a 50 site limit, Release Preview and Premier Success for Tableau Cloud.

Tableau Cloud+ edition includes some features that require configuration, and this topic describes what you need to do for each of them. Some are unique to Tableau Cloud+ while others are shared with other editions of Tableau Cloud. A few require configuration in Salesforce.

Initial steps depend on what type of customer you are:

- New Tableau customers
    
    As a new Tableau Cloud customer you should get familiar with Tableau Cloud before you explore the unique features of the Tableau Cloud+ edition. See [Get Started](https://help.tableau.com/v0.0/online/en-gb/to_get_started.htm) and [About Tableau Cloud+ Edition](https://help.tableau.com/v0.0/online/en-gb/to_tab_cloud_plus_features.htm) to begin, then follow the configuration steps below.
- Existing Tableau Cloud customers
    
    For existing Tableau Cloud customers who upgrade to Tableau Cloud+, there is little to do regarding ‘migrating’. Your existing sites remain (there’s no need to ‘migrate’ them), but unique Tableau Cloud+ features require some configuration.

## Configure Tableau Cloud and Salesforce for Tableau Cloud+ features

These Tableau Cloud+ features require configuration before you can use them:

- **Tableau Pulse**: [Set Up Your Site for Tableau Pulse](https://help.tableau.com/v0.0/online/en-gb/pulse_set_up.htm) (**Note:** Be sure to enable Tableau Pulse summaries of key metrics, which is described in the same topic, here: [AI in Tableau for Tableau Pulse](https://help.tableau.com/v0.0/online/en-gb/pulse_set_up.htm#tableau-ai).)
- **Tableau Agent** in Prep, Catalog and Web authoring: [Turn On AI in Your Tableau Cloud Site](https://help.tableau.com/v0.0/online/en-gb/setup_tabAI_site_setting.htm) to enable Tableau Agent.
    
    This requires configuration on each Tableau Cloud site _and_ in a Salesforce org that has Einstein generative AI configured. It also requires a Data 360 instance.
    
    - A Data 360 instance is provided to Tableau Cloud+ customers who do not have one.
    - For those that do not have an Enterprise edition level or higher Salesforce org, one will be provided as part of the Tableau Cloud+ licence.
- **Data 360** Configure Data 360 by setting up an admin user and turning Data 360 on: [Step 2: Set up a Data Cloud Architect User](https://help.tableau.com/v0.0/online/en-gb/setup_tabAI_site_setting.htm#setup_dc_permissions).

The following features are not unique to Tableau Cloud+ but provide additional important functionality in your Tableau Cloud instance:

- **Data Management**: [About Data Management](https://help.tableau.com/v0.0/online/en-gb/dm_overview.htm) (comes with one resource block. For more information, see [Resource Blocks](https://help.tableau.com/v0.0/online/en-gb/to_resource_blocks.htm)).
- **Advanced Management**: [About Tableau Advanced Management on Tableau Cloud](https://help.tableau.com/v0.0/online/en-gb/itm_intro.htm)
- **Tableau Cloud Manager**: Manage multiple Tableau Cloud sites using TCM. Tableau Cloud+ customers get up to 50 sites. For details about using TCM, see [Use Tableau Cloud Manager](https://help.tableau.com/v0.0/online/en-gb/cloud_manager_intro.htm).
- [Premier Success](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/): Get maximum value from Tableau with expert guidance and expedited support.
- [eLearning](https://www.tableau.com/en-gb/learn/training/elearning): Learn Tableau on your own schedule using self-paced online courses.