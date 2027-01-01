---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78e9de73e6486d8f3c609d5ef6df2d946f5b3c3b710f41a1897843e068c9e085
title: Set Up Expert Finder for Swarming
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/prep_omni_for_swarming.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.prep_omni_for_swarming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d10d2d9d41b49e7b3efe1f4e4f3490b495f103689a96c30f7d98a8e18fa2a3d3
description: Set up Expert Finder, a key part of swarming, which is powered by Omni-Channel and skills-based routing.
products:
  - Service Cloud
release: "264"
---
# Set Up Expert Finder for Swarming

Set up Expert Finder, a key part of swarming, which is powered by Omni-Channel and skills-based routing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Omni-Channel routes work requests to the most available support reps in your Lightning console. And with skills-based routing, your contact center can route work to the support reps who are the best fit for the job.

![Omni-Channel routing infographic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/omni_swarming.png)

In Swarming, these tools work together to ensure that collaboration requests go to the experts best equipped to resolve them.

![Graphic showing the steps to set up Expert Finder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/swarming_omni_steps.png)

To get the most out of Swarming, set up Omni-Channel and skills-based routing with these licenses.

- Enable Chat
- Service Desk
- Service Cloud User Feature License
- Flow User Feature License

#### See Also

- [Set Up Omni-Channel](https://help.salesforce.com/s/articleView?id=service.service_presence_intro.htm&type=5&language=en_US)
- [Routing with Skills-Based Routing Rules](https://help.salesforce.com/s/articleView?id=service.omnichannel_attribute_based_routing.htm&type=5&language=en_US)

## Set Up Skills and Service Resources for Swarming

Service resources reflect individual support reps. Create a service resource to represent the different types of support reps that can use Swarming. For example, one resource can represent a support rep with Python and Perl skills, while another represents a support rep who’s a product expert that speaks Spanish. When configuring the service resource, make sure that Skill Level is enabled for the service resources in the Skill or Requirement object.

1. [Check that Omni-Channel is enabled](https://help.salesforce.com/s/articleView?id=service.omnichannel_enable.htm&type=5&language=en_US).
2. Enable skills-based routing to route swarms to the right experts.
3. [Add the Omni-Channel utility](https://help.salesforce.com/s/articleView?id=service.omnichannel_add_utility_to_console.htm&type=5&language=en_US) to the Service Console app.
4. [Create service resources](https://help.salesforce.com/s/articleView?id=service.omnichannel_skills_based_routing_create_service_resources.htm&type=5&language=en_US) for swarming support reps.
    
    ![New Service Resource](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/swarm_service_resource.png)
5. [Create skills for swarming agents](https://help.salesforce.com/s/articleView?id=service.omnichannel_skills_based_routing_create_skills.htm&type=5&language=en_US), such as Python or French.
6. From the swarming service resource, [assign the relevant skills](https://help.salesforce.com/s/articleView?id=service.omnichannel_skills_based_routing_assign_skills.htm&type=5&language=en_US).
    
    ![Service Resource Skills related list on the Service Resource record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/swarm_python_service_resource_skill.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note If you don’t see the Skills related list on the Service Resource, add the Skills related list to the page layout.

#### See Also

- [Create Service Resources for Agents](https://help.salesforce.com/s/articleView?id=service.omnichannel_skills_based_routing_create_service_resources.htm&type=5&language=en_US)

## Set Up Presence Configurations for Swarming

To route swarms to experts only when they have capacity, configure Swarming-specific presence configurations. Presence configurations determine how much capacity your support reps have and the Omni-Channel behaviors that they can access while they assist customers. Make sure that Allow Agents to Decline Requests is selected when you create a default presence configuration for your support reps.

1. [Create a Swarming presence configuration and assign it to your Swarming users](https://help.salesforce.com/s/articleView?id=service.service_presence_create_presence_configurations.htm&type=5&language=en_US).
2. [Define your presence configuration’s capacity rules and settings](https://help.salesforce.com/s/articleView?id=service.service_presence_configuration_settings.htm&type=5&language=en_US).

#### See Also

- [Create Presence Configurations](https://help.salesforce.com/s/articleView?id=service.service_presence_create_presence_configurations.htm&type=5&language=en_US)

## Create a Swarming Service Channel

Create a Swarming service channel to route swarm request records to the right support reps.

1. From Setup, in the Quick Find box, enter Omni-Channel, and then select **Omni-Channel Settings**.
2. To route swarm requests to experts only when they’re available to help, [enable a status-based capacity model](https://help.salesforce.com/s/articleView?id=service.omnichannel_status_based_capacity.htm&language=en_US).
3. From Setup, in the Quick Find box, enter Service Channels, and then select **New**.
4. Enter a name for your swarming channel, such as Swarming.
5. For Salesforce Object, select **Swarm Member**.
6. For Capacity Model, select **Status-based**.
7. For Status Field, choose **Status**.
8. Set Values for In-Progress to **New** and **In Progress**.
9. Select **Check agent capacity on reopened work items** and **Check agent capacity on reassigned work items**, and then save your changes.
    
    ![Service channel setup page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/service_channels.png)

#### See Also

- [Create Service Channels](https://help.salesforce.com/s/articleView?id=service.service_presence_create_service_channel.htm&type=5&language=en_US)

## Set Up Presence Statuses and Permission Sets for Swarming

Use presence statuses to indicate whether a user is online and available to receive swarm requests, or away or offline. With Swarming, your support reps can use presence statuses to enhance the skills-based swarm requests sent through Expert Finder. You can use permission sets to extend support reps’ functional access without making any lasting changes to their profiles.

Support reps need two presence statuses for swarming.

- **Available**
    
    If you have multiple channels available such as Swarm Request, Available-Case, this status can be specific to a particular channel. Or it can be a single status that groups multiple channels such as Available for all channels.
- **Busy**
    
    This status always applies to all available channels unless otherwise specified.

1. Create an Available for Swarming presence status and set the channel to Swarm Channel.
    
    ![Swarming presence status and Swarming channel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/swarm_presence_status.png)
2. Create an Unavailable for Swarming Busy presence status.
3. Add the presence statuses to the Swarming, Slack Service User, or custom permission sets.
4. Save your changes.

#### See Also

- [Create Presence Statuses](https://help.salesforce.com/s/articleView?id=service.service_presence_create_presence_status.htm&type=5&language=en_US)
- [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US)

## Set Up Trigger Flow for Swarming with Expert Finder

To add members to a swarm with Expert Finder, powered by Omni-Channel skills-based routing, configure the Support Rep Workflow Trigger flow in Setup.

1. From Setup, in the Quick Find box, enter Process Automation Settings, and then select **Process Automation Settings**.
2. Choose a default workflow user, and then save your work. This username is displayed when the user who triggered the rule isn’t active.
    
    ![Process automation settings page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/trigger_flow.png)
3. Save your changes.
4. (Optional) To customize the trigger flow, make and activate a clone.
    1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. Select **Agent Workflow Trigger** from the list of flows, and then click **Save As** to make a clone.
    3. Enter a name for your new flow, and then save your work.
    4. To turn it on, open the cloned trigger flow in Flow Builder, and select **Activate**.

#### See Also

- [Designate Default Workflow User](https://help.salesforce.com/s/articleView?id=platform.workflow_defaultuser.htm&type=5&language=en_US)