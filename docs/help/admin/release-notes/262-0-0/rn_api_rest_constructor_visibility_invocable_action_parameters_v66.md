---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f18e2daf27674953205cb293b17dbb6d646836ed1cce19ad9865f8340cf8685e
title: Calls to Invocable Actions Are Validated for Constructor Visibility Requirements in API Version 66.0 and Later
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_api_rest_constructor_visibility_invocable_action_parameters_v66.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_rest_constructor_visibility_invocable_action_parameters_v66.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c788e57606d9f854886db7d544cafaf53bb1dcf118626f817efab0f72e7000ec
description: Starting in API version 66.0, REST API calls validate that custom Apex classes used as invocable action parameters have visible no-argument constructors. If the constructor isn't visible with appropriate access modifiers, the API call fails. This versioned change applies to Salesforce if you haven't enabled the Enforcing No-Argument Constructor release update. Previously, API calls succeeded even if the constructor wasn't visible. In API version 66.0 and later, the API call fails if the constructor lacks appropriate access modifiers.
products:
  - Cross Cloud
release: "262"
---
# Calls to Invocable Actions Are Validated for Constructor Visibility Requirements in API Version 66.0 and Later

Starting in API version 66.0, REST API calls validate that custom Apex classes used as invocable action parameters have visible no-argument constructors. If the constructor isn't visible with appropriate access modifiers, the API call fails. This versioned change applies to Salesforce if you haven't enabled the Enforcing No-Argument Constructor release update. Previously, API calls succeeded even if the constructor wasn't visible. In API version 66.0 and later, the API call fails if the constructor lacks appropriate access modifiers.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.