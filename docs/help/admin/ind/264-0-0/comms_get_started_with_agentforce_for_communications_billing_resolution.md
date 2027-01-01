---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8d558c40d443dc90f6dfa71ffce0044b2d1f711f1bc2fa4cffa340c9e38567b
title: Get Started with Agentforce for Communications Billing Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_get_started_with_agentforce_for_communications_billing_resolution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_get_started_with_agentforce_for_communications_billing_resolution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 387bbc1341aecd53c73e35a299ad734bd2785fcd04a1e0d4e7aebfac515e3cac
description: Enhance the efficiency and accuracy of your service reps in addressing customer inquiries by integrating the AI-powered assistive and autonomous capabilities of Agentforce into your Communications Service Console.
products:
  - Communications
release: "264"
---
# Get Started with Agentforce for Communications Billing Resolution

Enhance the efficiency and accuracy of your service reps in addressing customer inquiries by integrating the AI-powered assistive and autonomous capabilities of Agentforce into your Communications Service Console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Communications add-on</td></tr></tbody></table>

When you set up Agentforce for Communications Billing Resolution, you need some additional configuration such as creating named credentials, assigning permission sets to external credential principal, configuring HTTP callout actions in flows, and customizing the flows by using Agentforce assets.

Before you begin, make sure that your org has a Communications Service Console configured. See [Communications Service Console documentation](https://help.salesforce.com/s/articleView?id=ind.comms_communications_cloud_b2c_agent_console_overview.htm&language=en_US).

- **[Licenses Required for Using Agentforce for Communications Billing Resolution](https://help.salesforce.com/s/articleView?id=ind.comms_licenses_required_for_using_agentforce_for_billing_resolution.htm&release=264.0.0&type=5)**  
    Boost the efficiency of your service reps by integrating the assistive and autonomous AI capabilities of Agentforce into your business in Communications Cloud to resolve billing inquires and raise disputes, if any.
- **[Assign Permission Set to Users for Using Agentforce for Billing Resolution](https://help.salesforce.com/s/articleView?id=ind.comms_assign_permission_set_to_users.htm&release=264.0.0&type=5)**  
    Give your users access to the Agentforce for Billing Resolution feature by assigning them a permission sets. With these permission sets, users can enable Agentforce and use the this feature.
- **[Set Up Agentforce for Communications Billing Resolution](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_agentforce_for_communications_billing_resolution.htm&release=264.0.0&type=5)**  
    To give service reps and other users access to the powerful generative AI features for billing resolution, admins must set up Einstein Generative AI and Agentforce. Service reps can work with the standard Agentforce subagents provided in Communications Cloud.
- **[Set Up Named Credential](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_named_credential.htm&release=264.0.0&type=5)**  
    To integrate Billing Resolution with standard industry external billing systems, such as Aria Billing, an HTTP callout as Action is used within the flow. Use named credentials to store and manage the credentials needed for HTTP callouts from Salesforce to external APIs. Salesforce manages all authentication for callouts that specify a named credential as the callout endpoint, helping you skip the remote site settings for the site defined in the named credential.
- **[Assign Permission Set to External Credential Principal](https://help.salesforce.com/s/articleView?id=ind.comms_assign_permission_set_to_external_credential_principal.htm&release=264.0.0&type=5)**  
    You must assign a permission set to the external credential principal that you created to the user responsible for using the Agentforce features.
- **[Configure an HTTP Callout Action in Flows](https://help.salesforce.com/s/articleView?id=ind.comms_configure_an_http_callout_action_in_flows.htm&release=264.0.0&type=5)**  
    HTTP Callout guides you when you enter the details about the HTTP web-based service or REST API endpoint that you’re connecting to. After you complete the configuration, invoke the action in a flow. HTTP Callout assumes that you’re familiar with the API that you want to call.