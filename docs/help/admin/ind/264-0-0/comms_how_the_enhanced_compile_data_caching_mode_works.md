---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca2692a15d716e9b52139b74674801c25f5a1cd7efad2c3e4c5ec2ed7b9959d0
title: How the Enhanced Compile Data Caching Mode Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_how_the_enhanced_compile_data_caching_mode_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_how_the_enhanced_compile_data_caching_mode_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05d994a6925a2891a46d2dfdd85c7b9d203bb82b7e3660685e883dbf08fb10ae
description: Enhanced mode uses modular, chunked steps to process complex data like pricing and hierarchies without resource constraints. By isolating tasks that use ID-based bookmarking, it efficiently manages high-volume catalogs while staying within system limits.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# How the Enhanced Compile Data Caching Mode Works

Enhanced mode uses modular, chunked steps to process complex data like pricing and hierarchies without resource constraints. By isolating tasks that use ID-based bookmarking, it efficiently manages high-volume catalogs while staying within system limits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

The enhanced mode includes these specialized jobs:

- Compiled Data Cache Maintenance
- Cleans up temporary records created during jobs execution

- Create ID-Based Bookmarks
- Creates bookmarks for chunking for different objects like PriceListEntry, Promotion, TimePlan, TimePolicy, and PromotionItem
- Tracks data processed in each step

- Compile Context Rules
- Processes context rules in chunks
- Uses configurable chunk size

- Compile Product Configure Procedure
- Processes PCPs in chunks
- Handles large PCP datasets

- Compile Product Hierarchy
- Processes products and their hierarchies, along with related information
- Optimized for large catalogs

- Create Compiled Price List for PBE Ranges
- Separate step for price list mapping
- Prevents memory issues

- Compile Promotion
- Promotion Items compilation is segregated from this step
- Chunked processing

- Compile Promotion Items
- Separate step for promotion items
- Chunked processing

- Compile Pricing
- Processes pricing in chunks
- Handles large price lists

Here’s the list of jobs in your user profile:

![Generate Compile Data Job](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/generatecompliedatajob.png)