---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9e94227f85e4333029bbc3f89d396df081d7795cac9b8098857f460521d3a8f
title: What to Know About Personalization Use Case Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_use_case_wtk.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_use_case_wtk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cae73943a243854ca02417baed4e75c6dde6ace6d4ecf5ccdeb5f09d147b4163
description: The use case setup provides a one-time configuration and deployment of a Personalization use case to a data space. The setup process creates all assets necessary for a complete and functional Personalization use case.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# What to Know About Personalization Use Case Setup

The use case setup provides a one-time configuration and deployment of a Personalization use case to a data space. The setup process creates all assets necessary for a complete and functional Personalization use case.

When using the use case setup process, keep these considerations in mind:

- The use case options currently supported in this setup are intended for customers who don’t have any profile data graphs in the data space they intend to deploy the use case.
- Completing this process creates and deploys a profile data graph for the selected use case. For this reason:
    - You can’t deploy a use case to a data space that already contains any profile data graphs.
    - You can’t deploy a use case more than once to the same data space using this process.
- After creating the necessary use case assets, the setup process automatically verifies proper data model configuration. During this verification, the process flags any objects missing from the data stream, or any unmapped object fields. Before you can deploy the use case and its assets, you must repair any missing or unmapped data.

#### See Also

- [What the Use Case Setup Deploys](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_use_case_what_deployed.htm&release=264.0.0&type=5 "You can currently select from two different use cases to deploy – Maximize Revenue and Maximize Clicks. Each use case creates and deploys different assets.")
- [Deploy a Preconfigured Personalization Use Case](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_use_case_deploy.htm&release=264.0.0&type=5 "Deploy a recommender-based use case that generates personalized, targeted recommendations for individuals to advance a specific business-related goal. The use case setup process currently supports two predefined use cases–Maximize Revenue and Maximize Clicks. These predefined objectives map and include certain Data 360 entities in your profile and item data graphs.")