---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52a67277222834892d5f663de1cb340632b58142ac32716a8385b8f422ac99a0
title: Troubleshoot Scope and Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_troubleshoot_scope_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_troubleshoot_scope_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95d2af5d873bc96f0e248f73b4d170058d7731b170bf5b4252740daa7f03aab2
description: Fix common problems with limiting what a third-party agent can access and do in the Headless Toolkit App.
products:
  - Salesforce Platform
release: "264"
---
# Troubleshoot Scope and Access

Fix common problems with limiting what a third-party agent can access and do in the Headless Toolkit App.

## The Agent Does Something Your Scope Is Meant to Block

**Cause:** The agent has no scope assigned, or its scope doesn't cover the action.

**Resolution:** Open the agent in **Agent Identity** and assign one of the scopes. Then run the scope test again. See [Quickstart: Verify and Test Your Third-Party Agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_test_third_party_agents.htm&release=264.0.0&type=5 "Test your third-party agent to confirm it sees only what the user can see, can’t act outside its scope, and leaves a trace you can review.").

## The Agent Can't Do Something You Expect It to Do

**Cause:** The scope is too narrow, or the user doesn't have access in Salesforce.

**Resolution:** Check that the user can do the action in Salesforce. Then review the scope in **Agent Access**.

## The Agent Returns a Field You Meant to Hide

**Cause:** The scope doesn't hide the field, or field-level security allows it.

**Resolution:** Review the scope and the user's field-level security.

## The Agent Works for One User but Not Another

**Cause:** The users have different permissions. The agent works within each user's permissions, limited further by the scope.

**Resolution:** Compare the two users' access in Salesforce.