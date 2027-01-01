---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bda11e1cc808feb42bdb4eb4043f1861a38aa3237d0c9364ef05e765b0a8295
title: Connect Agents to Your Knowledge Sources in the New Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_agentforce_data_library_new_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_data_library_new_builder.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 051e6d5433d9d3701992a45d8b88479cb6441d43088b9aa92fad388876a726c1
description: Build agents grounded in your unique business data with the predictability that your business demands. Now, you can use the Answer Questions with Knowledge action via an Agentforce Data Library in the new Agentforce Builder. Agents built in the new Agentforce Builder can access the knowledge you’ve added to their assigned data library, ensuring they provide the most accurate and up-to-date responses.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Connect Agents to Your Knowledge Sources in the New Agentforce Builder

Build agents grounded in your unique business data with the predictability that your business demands. Now, you can use the Answer Questions with Knowledge action via an Agentforce Data Library in the new Agentforce Builder. Agents built in the new Agentforce Builder can access the knowledge you’ve added to their assigned data library, ensuring they provide the most accurate and up-to-date responses.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Agentforce for Service, Agentforce for Sales, Foundations or Agentforce 1 editions. Agentforce Data Library requires Data Cloud. Intelligent Context isn’t available in Data Cloud 1 orgs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note The new Agentforce Builder is a beta service that is subject to the Beta Services Terms at [Agreements -](https://www.salesforce.com/company/legal/agreements/) [Salesforce.com](http://salesforce.com) or your written Unified Pilot Agreement, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this beta service consumes usage types per the [Agentforce and Generative AI Usage and Billing documentation](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&language=en_US&type=5) and is at the Customer’s sole discretion.

**When:** This feature is available in December 2025.

**How:** The new Agentforce Builder makes it possible to build more complex, more reliable agents in a text editor-inspired interface.

From the App Launcher, find and select Agentforce Studio, and then click **Agents**. There are two steps to ground your Agents on your knowledge: 1) add a data library that contains the knowledge you want your agents to use, and 2) add the Answer Questions with Knowledge action. To add a data library to a new or existing agent, in the Explorer click **Data,** then select **Data Library**. A Data Library tab opens in the canvas and your available data libraries appear in the dropdown list. Select a data library and, to show citations, select **Show sources**. To create a data library, go to Agentforce Data Library in Setup.

![Adding a data library to an agent in the new Agentforce Builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_agentforce_data_library_nga.png)

From the new Agentforce Builder, you can add and configure the Answer Questions with Knowledge action from the Asset library, and then preview your agents with live or mock data.

#### See Also

- [_Salesforce Help_: Agentforce Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_parent.htm&language=en_US)
- [_Salesforce Help_: The New Agentforce Builder (Beta)](https://sfdc.co/build_agents)