---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb97d4058122826370cf9d7c6d5016ddf75e623090e5d84e82c4bf3faabaf425
title: Introduction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/draes/guides/cce/draes/draes-introduction.md
canonical_url: https://developer.salesforce.com/docs/platform/draes/guide/draes-introduction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f4efc84067e019a70bc023b861327ffb58baf0b4bae6690ac0d4aab0fe6db2a
products:
  - Security
---

# Introduction

This guide introduces advanced topics in user record access, and provides recommendations on how to configure your organization to optimize access control performance.

In particular, this guide focuses on the effects of group maintenance on sharing performance and the built-in sharing behaviors that support Salesforce applications. It also:

-   Addresses how to avoid common configuration traps that can drag down the performance of your record-level access system
-   Introduces some key platform features that can help you speed up large-scale sharing realignments

This guide is intended for expert architects working on Salesforce implementations with complex record access requirements or large-scale sales organization realignments. However, the sharing best practices covered can be applied to orgs of any size.

This guide assumes expertise in Salesforce administration and security, and knowledge of SQL and relational database concepts. It also assumes a familiarity with the content in [Record-Level Access: Under the Hood](https://developer.salesforce.com/docs/atlas.en-us.salesforce_record_access_under_the_hood.meta/salesforce_record_access_under_the_hood/uth_intro.htm), which explains the inner workings of the flexible and powerful Salesforce record access infrastructure.

