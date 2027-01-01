---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 490ebc929132908321ffbe13a66957951442607ce88135115eefdc4621f42183
title: Flow Builder Features and Elements for Marketers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_flow_elements_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_flow_elements_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 816f7711dd1b277e459846f584f4a92c684a4f3e6569686ddf2a9c108631e4c2
description: Flow Builder is a tool for creating automation solutions to business challenges faced by various industries and roles. Marketers have access to portions of Flow Builder that are helpful for accomplishing marketing jobs.
products:
  - Marketing
release: "264"
---
# Flow Builder Features and Elements for Marketers

Flow Builder is a tool for creating automation solutions to business challenges faced by various industries and roles. Marketers have access to portions of Flow Builder that are helpful for accomplishing marketing jobs.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

## Flow Features for Marketers

Many Flow Builder features are available only in other clouds and to users and Salesforce admins with certain permissions. This list contains features that are accessible to Marketing Cloud Next users.

  
| Feature | Description | Availability |
| --- | --- | --- |
| Flow Reports | Standard reports for flow data. These reports are installed at setup as part of the provided data kits. | Marketing Cloud Next Growth and Advanced editions |
| [On-Canvas Insights](https://help.salesforce.com/s/articleView?id=platform.flow_monitor_on_canvas_insights.htm&type=5&language=en_US) | Recent metrics for active and completed flows that appear on the flow canvas. Turn on Insights in the Analytics tab of a flow element's editing panel. | Marketing Cloud Next Advanced edition |
| [Path Experiments](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_path_experiment.htm&type=5&language=en_US) | An element that triggers different experiences within a group of people. Use path experiments to create up to 10 versions of an A/B/N-style test. | Marketing Cloud Next Advanced edition with Personalization. |

## Flow Elements for Marketing Automation

    
| Element | Description | In Audience Flows | In Automation Event-Triggered Flows | In Activation-Triggered Flows |
| --- | --- | --- | --- | --- |
| [Add to Actionable List](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_add_actionable_list.htm&language=en_US) | An Add to Actionable List element adds an individual to an actionable list. | Yes | Yes | Yes |
| [Assign to Queue](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_assign_to_queue.htm&language=en_US) | An Assign to Queue element is a marketing completion action that assigns leads to a selected queue. | Yes | No | No |
| [Assign to User](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_assign_to_user.htm&language=en_US) | An Assign to User element is a marketing completion action that assigns leads to a selected user. | Yes | No | No |
| [Assignment](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_assignment.htm&type=5&language=en_US) | An Assignment element sets values in variables, collection variables, record variables, record collection variables, and global variables. | Yes | Yes | Yes |
| [Collection Filter](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_filter.htm&type=5&language=en_US) | A Collection Filter element applies criteria to a collection, and then outputs a new collection that contains only the items that meet the criteria. | Yes | Yes | Yes |
| [Collection Sort](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_sort.htm&type=5&language=en_US) | A Collection Sort element reorders the items within a collection and optionally limits the number of items that remain in the collection after the sort. | Yes | Yes | Yes |
| [Create Campaign Member](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_create_campaign_member.htm&language=en_US) | A Create Campaign Member element creates a campaign member. | Yes | No | Yes |
| [Create Consent](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_consent_request.htm&type=5&language=en_US) | A Consent Request element creates or updates the consent status for a contact point related to a unified individual in the flow. | No | Yes | Yes |
| [Create Records](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_data_create.htm&type=5&language=en_US) | A Create Records element creates one or more records in your Salesforce org. | Yes | Yes | Yes |
| [Decision](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_decision.htm&type=5&language=en_US) | A Decision element is like an IF/ELSE statement. It evaluates a set of conditions and routes individuals to paths based on the outcome of those conditions.  | Yes | Yes | Yes |
| [Delete Records](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_data_delete.htm&type=5&language=en_US) | A Delete Records element permanently deletes Salesforce records in your org. | Yes | Yes | Yes |
| [Forward to Bot/Agent](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_forward_to_bot_agent.htm&language=en_US) | A Forward to Bot/Agent element hands off customer engagement to an AI agent or human agent. | Yes | No | No |
| [Get Records](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_data_get.htm&type=5&language=en_US) | A Get Records element finds Salesforce records that meet filter conditions and stores values from the records in variables. | Yes | Yes | Yes |
| [Loop](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_loop.htm&type=5&language=en_US) | A Loop element starts a loop path for iterating over items in a collection variable. | Yes | Yes | Yes |
| [Notify User](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_notify_user.htm&language=en_US) | A Notify User element is a marketing completion action that sends an email notification to a specific user. | Yes | No | No |
| [Path Experiment](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_path_experiment.htm&type=5&language=en_US) | A Path Experiment element contains up to 10 versions of an experience to test content, scheduling, and other variables. Available in Advanced edition only. | Yes | Yes | No |
| [Remove from Actionble List](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_remove_actionable_list.htm&language=en_US) | A Remove from Actionable List element removes an individual from an actionable list. | Yes | Yes | Yes |
| [Send Email Message](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_email_message.htm&type=5&language=en_US) | A Send Email Message element sends an email message to segment members based on conditions defined in the flow. | Yes | Yes | Yes |
| [Send Mobile App Message](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_mobile_app_message.htm&language=en_US) | A Send Mobile App Message element sends a push notification message to flow members based on conditions defined in the flow. | Yes | No | No |
| [Send Mobile In-App Message](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_in_app_message.htm&language=en_US) | A Send Mobile In-App Message element sends a mobile in-app message to flow members based on conditions defined in the flow. | Yes | No | No |
| [Send SMS Message](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_sms_message.htm&language=en_US) | A Send SMS Message element sends an SMS message to flow members based on conditions defined in the flow. | Yes | Yes | Yes |
| [Send RCS Message](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_rcs_message.htm&language=en_US) | A Send RCS Message element sends an RCS message to flow members based on conditions defined in the flow. | Yes | Yes | No |
| [Send WhatsApp Message](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_whatsapp_message.htm&language=en_US) | A Send WhatsApp Message element sends a WhatsApp message to flow members based on conditions defined in the flow. | Yes | Yes | Yes |
| [Send to Journey](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_to_journey.htm&language=en_US) | A Send to Journey element sends flow members into Marketing Cloud Engagement journey. | Yes | Yes | Yes |
| [Subflow](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_subflow.htm&language=en_US) | A Subflow element launches another active flow that’s available in your org. | Yes | Yes | Yes |
| [Transform](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_transform.htm&language=en_US) | A Transform element maps and transforms source data to target data. | Yes | Yes | Yes |
| [Update Records](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_data_update.htm&type=5&language=en_US) | An Update Records element creates one or more records in your Salesforce org. | Yes | Yes | Yes |
| [Wait for Conditions](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_for_conditions.htm&language=en_US), [Wait Until Date](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_until_date.htm&language=en_US), [Wait for Amount of Time](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_for_amount_of_time.htm&language=en_US), and [Wait Until Event Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_until_event.htm&type=5&language=en_US) | Wait elements pause the flow when wait conditions are met, such as a date and time, a length of time, or an event. | Yes | Yes | Partial |