---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6a4c5975967696c8c760b0dec2437ad108db23a38893b087e4dbb81ed04975d
title: Automate Complex Quote Recreations Using Deep Clone APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_comms_automate_complex_quote_recreations_using_deep_clone_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_automate_complex_quote_recreations_using_deep_clone_apis.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d31f9ecc12b940381d89ef969b3fec9619ae53b25d960ff65368e04fd7694107
description: Replicate enterprise, multi-site, and single-site quotes using an invocable API to eliminate manual rebuilding of complex deal structures. Empower your admins and sales reps to perform deep clones that preserve all line items, pricing overrides, and hierarchical relationships without using a user interface. Integrate these actions into custom automated workflows to build high-scale agentic experiences.
products:
  - Cross Cloud
release: "262"
---
# Automate Complex Quote Recreations Using Deep Clone APIs

Replicate enterprise, multi-site, and single-site quotes using an invocable API to eliminate manual rebuilding of complex deal structures. Empower your admins and sales reps to perform deep clones that preserve all line items, pricing overrides, and hierarchical relationships without using a user interface. Integrate these actions into custom automated workflows to build high-scale agentic experiences.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management.

**How:** Admins can invoke the deep clone capability via a single invocable API delivered at the core CME managed package level. Pass a JSON parameter specifying the objects, relationships to include, and the mode of processing. Use synchronous processing for small tasks, and asynchronous processing, for large-scale jobs.

#### See Also

- [Salesforce Help: _Configure the Deep Clone API in Enterprise Sales Management (Managed Package)_](https://help.salesforce.com/s/articleView?id=ind.comms_clone_quote_api_esm_overview.htm&language=en_US)