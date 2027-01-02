---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85c1d3a0ddc67e0033b9b9b7f8c0065ee4c7032c17f3a62fde5cfae34d10b617
title: Performance Considerations for External File Store
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/server_external_filestore_performance.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/server_external_filestore_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 666082a2572670092de4a2143ade6653fcb9deb04eecf09c90de04d83247811e
description: Understand performance considerations for External File Store on Tableau Server.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Performance Considerations for External File Store

This topic lists the factors you must consider when you have External File Store to make sure you have optimal performance.

In this scenario where File Store is configured external to Tableau Server, you are storing the extracts on a network share. This means that Tableau Server will be accessing this data across the network. To ensure optimal performance, we recommend the following:

- Use Enterprise grade storage system to to ensure reliability and high data access performance.
- The storage system supports enough read IOPS:
    - Use Solid State Drives. If using spinning disks is the only option, use the fastest and as many as possible.
- The network infrastructure supports the following:
    
    - At least 10 GB Ethernet to support high speed data transfers between Tableau Server and the storage system.
    - No more than 10 millisecond storage latency between Tableau Server and the storage system.
    
    The above recommendations are based on testing done by the Tableau team. Your requirements and performance may vary. We highly recommend that you create your own benchmarks to assess the performance and determine resource requirements.
    
    When creating benchmarks, consider overall performance of Tableau Server with workbook load times as one of the key metrics. This is especially relevant to this configuration since External File Store mostly impacts extract based workbooks.
    
    You can use [Tabjolt](https://github.com/tableau/tabjolt) to do your benchmarks.

## Who can do this

Tableau Server Administrators monitor Tableau Server performance. However, there are network, hardware, and storage considerations that might either need access to make configuration changes to these resources. You may also choose to work with your network administrator to make any changes if you don't have access to these resources.