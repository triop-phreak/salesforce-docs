---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a847a21c78970c5957672de76bd73416daf21dd5dd62637d13774c215424d008
title: Associate a Retry Policy with an Orchestration Item Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_associate_a_retry_policy_with_an_orchestration_item_definition_237041.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_associate_a_retry_policy_with_an_orchestration_item_definition_237041.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f4390cff55f4e76b29f966669e0285277a1e7b8ec946e0af15c8aca84ec45bc
description: After creating an integration retry policy, associate that policy with an orchestration item definition (a callout). That callout uses the retry policy to determine how often, and how many times, to retry a failed connection.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Associate a Retry Policy with an Orchestration Item Definition

After creating an integration retry policy, associate that policy with an orchestration item definition (a callout). That callout uses the retry policy to determine how often, and how many times, to retry a failed connection.

Before You Begin

- [Configure an Integration Retry Policy](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_an_integration_retry_policy_236970.htm&release=264.0.0&type=5 "You can create a policy to control how orchestration items retry failed callouts to fulfillment systems. This step shows how to configure a policy that you've already enabled in the custom record type settings.")

1. Open or create an Orchestration Item Definition. For steps on doing so, see [View or Create an Orchestration Item Definition](https://help.salesforce.com/s/articleView?id=ind.comms_t_view_or_create_an_orchestration_item_definition_232030.htm&release=264.0.0&type=5 "Edit, examine, or create an orchestration item definition from the relevant Orchestration Plan Definition, or open Orchestration Item Definitions from the App launcher.")
2. Click in the **Retry Policy** field, type the name of the retry policy that you want to associate with this item, then click that name.
    
    ![The Retry Policy field and lookup results.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_int_retry_orch_item.png)
3. Configure the rest of the orchestration item, then click Save.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    If the orchestration item definition has specified both the **Number Of Retries** and the **Retry Policy**, then Order Management uses the **Retry Policy** and ignores the **Number of Retries fields**. See [Add a Number of Retries to an Orchestration Item Definition](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_a_number_of_retries_to_an_orchestration_item_definition_236829.htm&release=264.0.0&type=5 "You can set the number of retries that an orchestration item attempts after a failure. This topic explains how to set this number for a single orchestration item definition, rather than creating a policy that can be applied more broadly.")

The retry policy and the orchestration item are associated. Orchestration items based on this definition follow the associated retry policy.

- Order Management Plus: You've finished setting up retry policies.
- Order Management Standard: Go on to the What's Next section.

Order Management Standard Only: [Schedule the Integration Retry Job in Order Management Standard](https://help.salesforce.com/s/articleView?id=ind.comms_t_schedule_the_integration_retry_job_in_order_management_standard_237098.htm&release=264.0.0&type=5 "Start the Schedule Integration Retry Job from the Vlocity Order Management Admin Panel. After you've scheduled this job, it runs according to its custom settings. This job is relevant to retrying failed callouts, as well as moving a system interface to Online status.")