---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93941c349ae81406b08b4b266b3d02c6e8fdd727ac88354517f7ad46d3cd5b8a
title: Performance and Scalability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_forbearance_perf_scale.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_forbearance_perf_scale.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3d770f9713b30c66fba606fdc295d6392bd72b70bcbcae280dea18620e78793
description: The performance and scalability of your Forbearance solution are crucial to its success.
products:
  - Financial Services
release: "264"
---
# Performance and Scalability

The performance and scalability of your Forbearance solution are crucial to its success.

Consider the following for enhanced performance:

- User creation and registration should be lightweight and asynchronous. Consider performing operations in batches.
- Understand the performance implications of concurrency on landing pages. Robustly test for the number of custom components on a single page, the total number of registered users (avoid hitting limits for community portals),
- Carefully consider the design complexity of landing pages, including the number of custom components on a single page as well as the complexity of the sharing sets in your Salesforce environment.
- Improve performance by setting up a[custom domain for your Experience Cloud site](https://help.salesforce.com/articleView?id=networks_custom_domain.htm&language=en_US).
- [Enable Event Monitoring](https://help.salesforce.com/articleView?id=000228333&type=1&language=en_US) and set up dashboards to watch front-end and back-end performance
- Review [Concurrency Limits](https://trailhead.salesforce.com/en/content/learn/modules/app-development-without-limits/app-development-without-limits-concurrency) and volume-sensitive [Governor Limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm)

Scaling under load is crucial to success. If you expect new community users to be registered or created at high volumes in a short period of time, please work with your Account Team and CSM to discuss the right approach. Consider these resources for more on scaling limitiations and guardrails in general:

- [Flow Limits and Considerations](https://help.salesforce.com/articleView?id=flow_considerations.htm&type=5&language=en_US)
- [Communities Usage Allocation](https://help.salesforce.com/articleView?id=networks_usage_allocation.htm&type=5&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services_forbearance-264-0-0-production-enus/ed3dab3f-e4bf-4dec-86bb-0b1bef14c297/images/icon_note.png)

Note Consider engaging a Salesforce architect for guidance on high-data volume performance and scalability.