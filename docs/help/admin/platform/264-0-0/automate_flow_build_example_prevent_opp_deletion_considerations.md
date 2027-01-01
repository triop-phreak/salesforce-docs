---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cdf62875d3ae871228e85697c8f2bcc8500fa41c8ad48ebae7186bf85788422
title: Considerations for Preventing Closed-Won Opportunity Deletion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_example_prevent_opp_deletion_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_prevent_opp_deletion_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1e99a8ebd4c07a53d454c5ec4a474d3ed2021b275445b3b4fe4d37eae07c667
description: Before deleting multiple opportunities through the Data Loader or the API, choose a batch mode. If the flow blocks a closed-won record, partial-success mode deletes the other records. All-or-none mode rolls back the batch.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Considerations for Preventing Closed-Won Opportunity Deletion

Before deleting multiple opportunities through the Data Loader or the API, choose a batch mode. If the flow blocks a closed-won record, partial-success mode deletes the other records. All-or-none mode rolls back the batch.

The [Prevent Accidental Deletion of Closed-Won Opportunities Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_prevent_opp_deletion.htm&release=264.0.0&type=5 "This example creates a before-delete flow that blocks deletion of closed-won opportunities. It blocks deletions from the Salesforce app, Data Loader, or the API.") shows how to create the flow that blocks closed-won opportunity deletions.

When Data Loader or the API tries to delete a closed-won opportunity, the error output includes `FIELD_CUSTOM_VALIDATION_EXCEPTION`.

Data Loader and the Bulk API use partial-success mode by default. In this mode, only closed-won opportunities fail. Salesforce deletes the rest. In all-or-none mode, Salesforce rolls back the batch and deletes no records.