---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7639cb38886f8a0729fbffb62aa3d0cad5c27a72a65d43108a494794ab8ecac8
title: Caching Mechanisms for BRE and Rating Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_rating_cache_and_bre_cache_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_rating_cache_and_bre_cache_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 487f82f9ba0b51973c5ab4795f1be222fa65ced7a7793a6a0abca94fc2485d6e
description: Expression Sets and Decision Matrices use Salesforce Scale cache automatically and don’t rely on the Platform cache (Rating Cache). Only Calculation Procedures and Calculation Matrices use Platform cache to store rating data.
products:
  - Insurance
release: "264"
---
# Caching Mechanisms for BRE and Rating Components

Expression Sets and Decision Matrices use Salesforce Scale cache automatically and don’t rely on the Platform cache (Rating Cache). Only Calculation Procedures and Calculation Matrices use Platform cache to store rating data.

Expression Sets and Decision Matrices are managed by the Business Rules Engine (BRE) and use Salesforce internal Scale cache for caching metadata and execution results.

They don't use the Platform Cache (Rating cache) configured through Insurance Settings.

- For Expression Sets and Decision Matrices, use Salesforce Scale cache.
- For Calculation Procedures and Calculation Matrices, use Platform cache.

You don’t need to turn on or configure Scale Cache. It’s automatically enabled by Salesforce to optimize BRE performance. If you invoke Decision Matrices from Integration Procedures, you won’t see entries in the Platform Cache monitor.