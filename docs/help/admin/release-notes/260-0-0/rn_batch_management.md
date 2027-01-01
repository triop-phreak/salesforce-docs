---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a0c0d9f3654217494db34930652e9795af57a0613f2986c453cbfc361f112c9
title: Batch Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_batch_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_batch_management.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 403bac19aa6151855fc7cd4afdf8dbe12feff72e25141061af482433ffc254b3
description: Use related object fields to control eligibility criteria and to group records for processing. Make the most of the new enhancements to fast-track batch job runs. All Spring '26 Batch Management changes are available for a limited set of process types, excluding the Flow process type.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Batch Management

Use related object fields to control eligibility criteria and to group records for processing. Make the most of the new enhancements to fast-track batch job runs. All Spring '26 Batch Management changes are available for a limited set of process types, excluding the Flow process type.

- **[Use Related Object Fields to Build Granular Record Controls](https://help.salesforce.com/s/articleView?id=release-notes.rn_batch_management_filter.htm&release=260&type=5)**  
    Optimize batch job filters with conditions that use related object fields to make sure jobs process only records relevant to the business process. A job that rejects presented quotes for lost opportunities on cold accounts can use filters on Opportunity and Account fields to include only relevant quotes.
- **[Improve Batch Job Reliability by Grouping Related Records](https://help.salesforce.com/s/articleView?id=release-notes.rn_batch_management_group.htm&release=260&type=5)**  
    Group records by using fields such as parent record ID to make batch jobs more reliable and prevent row lock errors. You can also group records by related object fields to make sure that the batch job processes records with common dependencies together. For example, you can group quotes by their related opportunity accounts to avoid conflicts during parallel processing.
- **[Boost Batch Job Performance with the Latest Enhancements](https://help.salesforce.com/s/articleView?id=release-notes.rn_batch_management_performance.htm&release=260&type=5)**  
    Several enhancements make sure that batch jobs process records most efficiently and faster.
- **[New Tooling API Objects in Batch Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_batch_management_tooling_objects.htm&release=260&type=5)**  
    Use the new Tooling API objects in Batch Management to view the data sources and filter criteria of batch jobs.