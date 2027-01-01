---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68675fe679596d6617149493bdce942f0181072493b799558fee82c388cfee5d
title: Use New EventBus.publishWithAccessLevel() Methods for Better Access Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_use_new_eventbus_publishwithaccesslevel_methods_for_better_access_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_use_new_eventbus_publishwithaccesslevel_methods_for_better_access_control.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ef8fd01522474874fe7b163b72dbcc497fddc073d642842f9dab962619cc3e2
description: The EventBus class has a new set of publishWithAccessLevel() methods that mimic the existing publish() methods and take a required non-null AccessLevel parameter. These new methods are recommended over the existing publish() methods because they more clearly define the type of access needed by the Apex code.
products:
  - Cross Cloud
release: "262"
---
# Use New EventBus.publishWithAccessLevel() Methods for Better Access Control

The EventBus class has a new set of publishWithAccessLevel() methods that mimic the existing publish() methods and take a required non-null AccessLevel parameter. These new methods are recommended over the existing publish() methods because they more clearly define the type of access needed by the Apex code.

**Where:** This change applies to Developer, Enterprise, Performance, and Unlimited editions.