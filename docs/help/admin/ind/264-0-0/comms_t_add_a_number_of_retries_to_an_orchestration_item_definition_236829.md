---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cc5ce01040f87573cb7ec306d7585597cfcf3dd19f36c2e8d7889947d23e1d9
title: Add a Number of Retries to an Orchestration Item Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_add_a_number_of_retries_to_an_orchestration_item_definition_236829.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_add_a_number_of_retries_to_an_orchestration_item_definition_236829.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35ca03dbdb8f86e7b3f722579a4fb9af213617ff1befb71cb16cb9b8d6ecf9f1
description: You can set the number of retries that an orchestration item attempts after a failure. This topic explains how to set this number for a single orchestration item definition, rather than creating a policy that can be applied more broadly.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add a Number of Retries to an Orchestration Item Definition

You can set the number of retries that an orchestration item attempts after a failure. This topic explains how to set this number for a single orchestration item definition, rather than creating a policy that can be applied more broadly.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

If the orchestration item definition has specified both the **Number Of Retries** and the **Retry Policy**, then Order Management uses the **Retry Policy** and ignores the **Number of Retries fields**. See [Configure an Integration Retry Policy](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_an_integration_retry_policy_236970.htm&release=264.0.0&type=5 "You can create a policy to control how orchestration items retry failed callouts to fulfillment systems. This step shows how to configure a policy that you've already enabled in the custom record type settings.")

1. Open the Orchestration Item Definition window for the item definition that you want to edit. For steps on doing so, see [View or Create an Orchestration Item Definition](https://help.salesforce.com/s/articleView?id=ind.comms_t_view_or_create_an_orchestration_item_definition_232030.htm&release=264.0.0&type=5 "Edit, examine, or create an orchestration item definition from the relevant Orchestration Plan Definition, or open Orchestration Item Definitions from the App launcher.")
2. Select an existing callout, or create one.
3. Click the edit icon beside **Number Of Retries** and specify the number of retries. If you leave the field blank, the item is retried three times.
4. Click **Save**.

The number of retries is set. If an instance of that orchestration item definition fails, it moves to the Failed state and retries until it either succeeds, or fails the set number of times. If it fails the set number of times, it moves to the **Fatally Failed** state. You can see the retries listed the execution log.