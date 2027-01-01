---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4419198175a92ee7ad4ed5d997af17ff12d2e270d6ffaca384c6eb2e104367b9
title: Build Your Synonym Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_synonyms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_synonyms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e2ffe74fd2168a1d55118e724a38e9528b0b531980d4bd4b7e174e598b92b2e
description: A search for one term in a synonym group returns results for all terms in the group. For example, a search for thumb drive returns results for flash drive and memory stick when these three terms are in a synonym group.
products:
  - Cross Cloud
release: "264"
---
# Build Your Synonym Groups

A search for one term in a synonym group returns results for all terms in the group. For example, a search for thumb drive returns results for flash drive and memory stick when these three terms are in a synonym group.

There are two types of synonym groups.

**Standard synonyms**: Common English language synonym groups compiled and made available to all orgs for Salesforce Knowledge entities. Standard synonyms are enabled by default.

**Custom synonym groups**: Synonyms created specifically for an org by the admin. You can create custom synonym groups for these objects:

- Case
- Chatter Feed
- File
- Knowledge Article
- Idea
- Question
- Service Appointment
- Service Resource
- Service Territory
- Work Order
- Work Order Line Item

To set up synonym groups:

1. From Setup, in the Quick Find box, enter Synonyms, and then select **Synonyms**. You can’t edit or view standard groups. You can only disable all standard synonyms.
2. To create a custom synonym group, click **New** in Custom Synonym Groups. You can create up to 10,000 synonym groups with up to six terms in each group.