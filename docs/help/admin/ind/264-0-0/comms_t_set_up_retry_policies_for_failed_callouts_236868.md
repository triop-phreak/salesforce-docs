---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 918626bc36931f4bc9f7a1ce41612129f7693f6558fc4f54e0443954b1075eae
title: Set Up Retry Policies for Failed Callouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_set_up_retry_policies_for_failed_callouts_236868.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_retry_policies_for_failed_callouts_236868.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7c99894100a7a7cef3218f241e4360bca35c6cfe0275dbc31bbc6e8a6e05a9a
description: You can create policies that control how Order Management retries failed callouts to fulfillment systems. You can design callout so that if it fails to connect to an external system, it retries that connection based on the policy that you set up.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Retry Policies for Failed Callouts

You can create policies that control how Order Management retries failed callouts to fulfillment systems. You can design callout so that if it fails to connect to an external system, it retries that connection based on the policy that you set up.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

For retry policies to work, your org must be running in PlatformEvents mode. See [OM Standard: Platform Events for Orchestration](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardplatform_events_for_orchestration_241449.htm&release=264.0.0&type=5 "Starting with the Spring '21 release, new Order Management Standard customers use the PlatformEvents mode by default, instead instead of BatchApex mode. Customers using (or upgrading from) earlier versions have to make a few changes.")

Follow the steps on this page, or follow a link on each step to find more detailed instructions.

If you don't want to set up a policy, but instead want only to add a retry rule to a single orchestration item, see [Add a Number of Retries to an Orchestration Item Definition](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_a_number_of_retries_to_an_orchestration_item_definition_236829.htm&release=264.0.0&type=5 "You can set the number of retries that an orchestration item attempts after a failure. This topic explains how to set this number for a single orchestration item definition, rather than creating a policy that can be applied more broadly.")

1. If you're running a CME version before the Spring '22 release, follow this step. Otherwise, you can skip it: Add the integration retry policies to the custom record type settings. See: [Enable Retry Policies in the Custom Record Type Settings](https://help.salesforce.com/s/articleView?id=ind.comms_t_enable_retry_policies_in_the_custom_record_type_settings_236903.htm&release=264.0.0&type=5 "You can create rules that control how Order Management retries failed connections to fulfillment systems. Before those rules take effect, you must enable the policies in the Custom Record Type settings.")
2. Set up a retry policy from the **Integration Retries Policy** window. See [Configure an Integration Retry Policy](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_an_integration_retry_policy_236970.htm&release=264.0.0&type=5 "You can create a policy to control how orchestration items retry failed callouts to fulfillment systems. This step shows how to configure a policy that you've already enabled in the custom record type settings.")
3. If you have set up a retry policy, then associate that policy to an orchestration item definition. See: [Associate a Retry Policy with an Orchestration Item Definition](https://help.salesforce.com/s/articleView?id=ind.comms_t_associate_a_retry_policy_with_an_orchestration_item_definition_237041.htm&release=264.0.0&type=5 "After creating an integration retry policy, associate that policy with an orchestration item definition (a callout). That callout uses the retry policy to determine how often, and how many times, to retry a failed connection.")
4. OM Standard only: Click **Start** next to **Schedule Integration Retry Job** in the XOM Administration Panel. See [Schedule the Integration Retry Job in Order Management Standard](https://help.salesforce.com/s/articleView?id=ind.comms_t_schedule_the_integration_retry_job_in_order_management_standard_237098.htm&release=264.0.0&type=5 "Start the Schedule Integration Retry Job from the Vlocity Order Management Admin Panel. After you've scheduled this job, it runs according to its custom settings. This job is relevant to retrying failed callouts, as well as moving a system interface to Online status.")
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    OM Plus only: You can also define a default timeout and retry policy that applies to all auto tasks and callouts that aren't explicitly specified to follow a different policy. See [System-Wide Timeouts and Retry Policies in OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_system_wide_timeouts_and_retry_policies_in_om_plus_237192.htm&release=264.0.0&type=5 "You can define a default timeout and a default retry policy that applies to all auto tasks and callouts that aren't explicitly specified to follow a different policy.")