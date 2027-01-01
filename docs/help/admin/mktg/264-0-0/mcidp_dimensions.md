---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68398e9cbf0b98497636b6e923e26e4623c2d24572eaf122b4709bb764ed91ae
title: MDP Dimensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_dimensions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_dimensions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3b66b27248396dbe7886687300125d8994a362dfc1fa060dccbc488d52dae2e
description: In Marketing Cloud Intelligence Data Pipelines, a dimension is a qualitative non-numerical attribute that provides information about your dataset, for example, campaign name and campaign ID. A dimension can’t be counted, even when it includes a number. For instance, a campaign ID consists of numbers but you can’t calculate them.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Dimensions

In Marketing Cloud Intelligence Data Pipelines, a dimension is a qualitative non-numerical attribute that provides information about your dataset, for example, campaign name and campaign ID. A dimension can’t be counted, even when it includes a number. For instance, a campaign ID consists of numbers but you can’t calculate them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)

Note Creating a new help portal takes time. We're in the process of creating all the necessary topics for MDP. New content will become available over the next several months.

The dimension list shows which dimensions the data model uses and are available in your workspace. The available dimension types are: Text, Date, Link, Image, Number, Video.

From the dimension list, you can:

- Export the dimension list.
- Edit dimension display names.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)
    
    Note If a calculated dimension is inherited from another workspace, you can edit it only in the original workspace.
- Replace a dimension across your workspace.
- View the data stream associated with the dimensions.
- View which dimensions are mapped and unmapped.

- **[MDP Calculated Dimensions](https://help.salesforce.com/s/articleView?id=mktg.mcidp_dimensions_calculated.htm&release=264.0.0&type=5)**  
    A calculated dimension is a non-numerical field or dimension that you can create on top of your existing data. Calculated dimensions don’t exist physically in the database. Rather, each calculated dimension represents a query that can be referenced to from any report or pivot table.
- **[MDP Calculated Dimension Functions](https://help.salesforce.com/s/articleView?id=mktg.mcidp_dimensions_functions.htm&release=264.0.0&type=5)**  
    Marketing Cloud Intelligence Data Pipelines provides basic functions you can use to create dynamic calculated dimensions