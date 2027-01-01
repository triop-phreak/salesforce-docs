---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7788b9201fa395f3ac3564f03b0460f2cb3320155e313a63f0ea0ebf42e19f4
title: Configure Optional Apex Action Inputs Without Include Toggle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_builder_remove_include_toggle_for_apex_action_inputs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_remove_include_toggle_for_apex_action_inputs.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 627e6308edb4ab42019c07253efc9634989a4469f33237282682ad4ea1b27125
description: Flow Builder now hides the Include toggle for optional Apex action input parameters, streamlining the configuration experience. A red asterisk still denotes the required input parameters. Input parameters with default values still have an Override toggle.
products:
  - Cross Cloud
release: "262"
---
# Configure Optional Apex Action Inputs Without Include Toggle

Flow Builder now hides the Include toggle for optional Apex action input parameters, streamlining the configuration experience. A red asterisk still denotes the required input parameters. Input parameters with default values still have an Override toggle.

**Where:** This change applies to Lightning Experience and Salesforce Classic. It’s available in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Why:** Apex actions treat included optional parameters with no value the same as non-included parameters. The previous Include toggle created unnecessary configuration steps without affecting run-time behavior. The change eliminates this redundant toggle. Input fields for both required and optional parameters appear without requiring a toggle, making the configuration process more straightforward.