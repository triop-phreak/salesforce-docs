---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 55f8895df374aa3de2bf66935b0f0511f6aa2ff1ed92abcc63488056ef011387
title: "Step 6: Connect, Transform and Harmonise Data in Data Cloud"
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/tableau-next/tableau_next_setup_guide_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/en-gb/tableau_next_setup_guide_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 038312ae1327fb8949bc00abef3f0f138474b60b5e67921a71872f2ffe841755
description: "Step 6 of Tableau Next setup: connect, transform, and harmonize data in Data 360."
products:
  - Tableau Next
---
[Skip to main content](#main-content)

# Step 6: Connect, Transform and Harmonise Data in Data Cloud

> [!WARNING]
> 
> As of 14 October 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

**Who does this step?** Any user with a Data Cloud Architect permission set.

**About this step:** Tableau Next relies on data in Data Cloud. Before you can use all the functionality in Tableau Next, you need data to work with. However, these steps don’t need to be taken as part of setup.

**Note:** Data Cloud is a complex, powerful product in its own right. Because Data Cloud and Tableau Next can’t function without data in Data Cloud, the general steps for adding data to Data Cloud are listed. The information on this page is provided at a high level and isn’t intended to be sufficient for implementation. Refer to the more detailed documentation for complete details and steps.

### Bring in data to Data Cloud

**Why:** To get started with Data Cloud, you connect a data source. During data ingestion, data is brought into Data Cloud in its original form and stored in a data lake object (DLO).

How to do it

1. [Plan your Data Cloud Strategy](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm).
2. [Connect Data](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm).

Learn more: [Understanding Salesforce Data Terms](https://help.tableau.com/current/online/en-gb/tableau_next_sf_datacloud_terms.htm)

### Set up Data Model Objects (DMOs)

**Why:** Create, view and manage data model objects (DMOs). DMOs are fundamental to Data Cloud. Familiarise yourself with the definitions, concepts and resources related to DMOs before creating or working with them.

How to do it

1. [Prepare and Model Data](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_and_model_data.htm).
2. [Create, view and manage DMOs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm).

## Create a semantic model

**Why:** Tableau Semantics is a new Data Cloud layer, where you define, govern and query all your business metrics. Tableau Semantics operates on top of Data Cloud’s data sources and powers all consumption experiences that source data from Data Cloud. It’s applied on top of all the data sources you connect or ingest into Data Cloud and serves as a single source of truth for all your consumption layers.

How to do it

1. In Data Cloud, on the Semantic Layer tab, click **New Model**.
2. Select **Start with a New Model** and then click **Next**.
3. Select the data objects for your semantic model.
4. Deselect any fields you don’t want to include in the semantic model.
5. Click **Next** and then enter the model information.
6. Give the model a descriptive name and an API name, and enter an optional description. You can’t change the API name after the model has been created.
7. Click **Create**.
8. After your model has been created, you can add data objects and change the definitions.

Learn more: [Create a Semantic Model in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_create.htm&type=5)

## Enable Analytics Agent Readiness

**Why:** Optional, but required for Concierge. Perform this task to verify your model’s readiness and mark it as mature and ready for use by the Analytics Agent.

How to do it

1. In Data Cloud, on the Semantic Layer tab, select the relevant semantic model by clicking its name.
2. In the Semantic Model Builder, click the clipboard icon ![A clipboard icon.](/tableau/current/en-gb/tableau-next/en-gb/Img/TabNext_Analytics_Agent_Readiness.png). The Analytics Agent Readiness screen opens.
3. Read each item on the checklist. Based on your own judgement, tick the box for each item to confirm that the semantic model meets the recommended criteria.
4. Only after all boxes have been ticked will the Enable button be activated.
5. The Semantic Model Builder displays a tool tip indicating that an Analytics Agent is allowed to answer questions based on this semantic model.

Learn more: [Enable Analytics Agent Readiness](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)

## You’re done!

Congratulations! You’ve brought data into Data Cloud, set up a Data Model Object, and created a semantic model to add business context to your data.

_Continue to_ [Step 7: Build Out Tableau Next](https://help.tableau.com/current/tableau-next/en-gb/tableau_next_setup_guide_build.htm)

## Resources

- [Connect Data](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm) in Data Cloud
- Video: [Data Cloud Quick Start Guide](https://salesforce.vidyard.com/watch/FgGjA1fmzSzQR2o1u1UTmA?_gl=1*1mvf48h*_gcl_aw*R0NMLjE3NTc1NDMwMzUuQ2owS0NRand3NFRHQmhDS0FSSXNBRkxYbmRURDRDMi1kTE1RNFNPVW1GcW1YWTRDTU8wckxZTmh1U2VzUmRGdGZOX1lsb25rSUZVUFI5WWFBanZrRUFMd193Y0I.*_gcl_au*MjAwMzA0MzIxMC4xNzU2OTQxMDY1*_ga*OTM4NzQ1ODI0LjE3NTY5NDEwNjQ.*_ga_H6M98GGB18*czE3NTc1NTMzOTAkbzEzJGcxJHQxNzU3NTUzMzkxJGo1OSRsMCRoMA..)
- Trailhead: [Data Cloud Setup for System Admins](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-for-admins)
- [Get Started Using Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm)
- [Data Cloud Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm)
- Trailhead: [Navigate Setup](https://trailhead.salesforce.com/content/learn/modules/starting_force_com/starting_tour)
- Worksheet: [Data Cloud Checklist and Considerations](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Data_Cloud_Checklist.pdf) (PDF)

- [Data Cloud: Connectors and Integrations](https://help.salesforce.com/s/articleView?id=data.c360_a_sources_targets.htm) (full list of natively available connectors, connector services, integrations and enterprise data)
- [Set Up and Maintain Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm)