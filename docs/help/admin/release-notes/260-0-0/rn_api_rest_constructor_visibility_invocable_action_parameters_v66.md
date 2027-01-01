---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c391dfc06e6db027687b0da6b49bc5625b06f1585ae84f5477d186226f7656a
title: Calls to Invocable Actions Are Validated for Constructor Visibility Requirements in API Version 66.0 and Later
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_api_rest_constructor_visibility_invocable_action_parameters_v66.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_rest_constructor_visibility_invocable_action_parameters_v66.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23c318a956a273d1c46e04bc26251a8cac02df06ce8b52a189e42be661cc2213
description: Starting in API version 66.0, REST API calls validate that custom Apex classes used as invocable action parameters have visible no-argument constructors. If the constructor isn't visible with appropriate access modifiers, the API call fails. This versioned change applies to Salesforce if you haven't enabled the Enforcing No-Argument Constructor release update. Previously, API calls succeeded even if the constructor wasn't visible. In API version 66.0 and later, the API call fails if the constructor lacks appropriate access modifiers.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Calls to Invocable Actions Are Validated for Constructor Visibility Requirements in API Version 66.0 and Later

Starting in API version 66.0, REST API calls validate that custom Apex classes used as invocable action parameters have visible no-argument constructors. If the constructor isn't visible with appropriate access modifiers, the API call fails. This versioned change applies to Salesforce if you haven't enabled the Enforcing No-Argument Constructor release update. Previously, API calls succeeded even if the constructor wasn't visible. In API version 66.0 and later, the API call fails if the constructor lacks appropriate access modifiers.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

#### See Also

- [Provide Visible No-Argument Constructors for Custom Apex Classes Used as Invocable Action Parameters in API Version 66.0 and Later](https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_constructor_visibility_invocable_custom_classes_v66.htm&release=260&type=5 "If you haven't enabled the Enforcing No-Argument Constructor release update, a versioned change now implements this requirement. Starting in API version 66.0, Apex classes used for invocable action parameters must have a visible no-argument constructor. The constructor must be public for non-packaged classes or global for packaged classes invoked from outside the package. Use API version 65.0 or earlier with the release update disabled to maintain the previous behavior.")
- [Enforcing No-Argument Constructor on Apex Classes Used for Invocable Action Parameters (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_release_update_enforce_perm_requirements_on_built_in_apex_classes.htm&release=260&type=5 "When this update is enabled, you get access to certain built-in Apex classes that are available to be used as invocable action parameters. Additionally, this update enforces the visibility of the no-argument constructor on any class. This update was scheduled to be enforced in Summer ’26. Starting in Spring ’26, Salesforce no longer enforces this update, but we recommend that you enable it. This release update was previously named Enforce Permission Requirements Defined on Built-In Apex Classes Used as Inputs.")