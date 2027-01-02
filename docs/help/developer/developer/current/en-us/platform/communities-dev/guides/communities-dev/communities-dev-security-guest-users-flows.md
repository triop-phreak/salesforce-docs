---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aba86c0bea5b804caae2e89717bde20c7ef4bb4001e261bedb77d161184c599e
title: Flow Security
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-security-guest-users-flows.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-security-guest-users-flows.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aeaa927f34867f292cf6b8c962061b1db19bd9cbdd45c66a36b0bfd2d567c2b7
products:
  - Experiences
---

# Flow Security

If guest or external users must run flows, override the flow permission to grant access only to specific external user profiles, permission sets, or site guest user profiles, rather than allowing users to run all flows. Avoid running flows in system context when possible, and restrict access to subflows. Otherwise, ensure that you implement procedural access controls for those flows and subflows.

Flows are a powerful feature that can override platform security settings for access to objects and Apex classes. Flows can be used to activate and deactivate permission sets. Yet screen flows are driven by the browser with user-controlled input parameters. Therefore, we recommend [overriding the run flow permission](https://help.salesforce.com/articleView?id=platform.flow_distribute_security.htm&type=5) to assign access to specific flows based on the guest or external user profile or permission set. For guest users, configure flow access policies on the [guest user profile](https://help.salesforce.com/articleView?id=platform.rss_config_guest_user_profile.htm&type=5) for the appropriate site.

It’s also a good security practice to remove permissions to run subflows, even if users run the subflow independently. From a security perspective, it’s better to create two separate flows and give access only to the flow that the user runs directly, and not the one running as a subflow. Grant flow access only to the highest-level parent flow and not to the subflows. The same recommendation can apply to invocable Apex methods called by flows. Avoid granting user access to those classes, so that calling those methods is limited to only the flows that they were meant to be called from.

Be aware that if a user has permission to run a screen flow, they can:

-   Invoke the flow at any time and with parameters of their choosing.
-   Cancel the flow at any time.

These considerations also apply to subflows, or flows called from other flows.

In particular, flow users can:

-   View and modify the input (start) variables to a screen flow.
-   View output variables returned from a screen subflow to the parent flow.
-   If they have permission to run the subflow, modify input variables to subflows.

If any of these abilities violates your security policy, don’t use subflows. For example, if billing information or other sensitive information that must be kept confidential is handled by subflows. Keep business logic in the main flow.

