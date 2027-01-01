---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3d7495ea514eca0d97ed5f50f13b98022b617c0cb6304670ee732e8405e51fe
title: Identify Customers with Individual-Object Linking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/support_individual_object_linking_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.support_individual_object_linking_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: badadf784b1b3a1584824d7bda7dc3b4bdd295c730a57d906d42fcff72f427cb
description: To help support reps quickly assess a customer, automatically search, link, or screen-pop records during active Messaging, Email-to-Case, or Voice conversations.
products:
  - Service Cloud
release: "264"
---
# Identify Customers with Individual-Object Linking

To help support reps quickly assess a customer, automatically search, link, or screen-pop records during active Messaging, Email-to-Case, or Voice conversations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Support reps need help with identifying the humans behind their customer interactions. Individual-Object Linking, which replaces Channel-Object Linking, introduces a Search Individual flow action that associates contacts, leads, person accounts, or employees with an interaction.

To help you get started, Salesforce provides three flow templates that link individuals to interactions automatically. Add a template with just a few clicks, or customize it to suit your business needs.

You can add the Search Individual flow action to auto-launched flows, Omni-Channel flows, and screen flows. The flow action lets you take advantage of Individual-Object Linking in background processes or processes that accept user input.

## How It Works

The basic premise of each flow template is that it takes an interaction record and runs a search for associated individuals based on an identifier. Let’s look at how that happens with each template.

- **Find Contact Associated with Voice Call.** This template uses the end user’s phone number from the voice call record to find contacts associated with a voice call. If the search yields multiple results, the support rep can select one. If the search yields no results, the support rep can create an associated contact.
- **Find Contact for Associated Case from Email-to-Case.** For cases created in Email-to-Case, this template finds all contacts with email addresses that match the inbound email address that resulted in the case. The support rep selects the correct contact to link to the case. If the search has no results, the flow tells you so. If you want the flow to search other records, such as leads, person accounts, or employees, edit the Find Matching Contacts flow action.
- **Find Contact Associated with Messaging Session.** This template uses a search term or variable of your choice to find contacts associated with a messaging session. Edit the Find Matching Contacts flow action to choose the type of individual you want to search (contact, lead, person account, or employee) and insert your preferred search term or variable. If the search yields multiple results, the support rep can select one. If the search yields no results, the support rep can create an associated contact.

The flow template for Find Contact Associated with Messaging Session looks like this. The other flow templates are similar.

![Example flow template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/object_linking/individual_object_linking_messaging_flow.png)

## Why Salesforce Uses Flows for Linking

Channel-Object Linking offered a way to associate contact records to voice calls, web chat sessions, and messaging sessions in standard Facebook and WhatsApp channels. But as channel interactions evolve and modernize, Salesforce customers want more flexibility.

For example, some sales and marketing-focused customers want to represent an individual using a lead record. So the new Individual-Object linking flow template lets you search leads, employees, and person accounts in addition to contacts.

Digital engagement customers want to use this feature for Facebook and WhatsApp. Service customers want to use it for Email-to-Case. Building Individual-Object Linking into flows lets you map individuals to interactions in every channel.

Some customers want control over the search query and how data is created. Flow Builder lets you do something as simple as customize a search term or as complex as using HTTP callouts to search external sources. Businesses that use Salesforce Data 360 can match end users to support cases and give service reps context that improves the support experience.

In summary, customers want flexibility in how they identify the human at the end of the interaction. That’s what Individual-Object Linking delivers.

- **[Create a Flow to Link Voice Callers to Records](https://help.salesforce.com/s/articleView?id=service.channel_object_linking_flow_template.htm&release=264.0.0&type=5)**  
    To improve service and data quality, add a screen flow that guides support reps to find and link callers to leads, contacts, or employees.
- **[Create a Flow to Link Contacts to Cases](https://help.salesforce.com/s/articleView?id=service.case_object_linking_flow_template.htm&release=264.0.0&type=5)**  
    To improve service quality, add a flow that finds contacts for cases created by Email-to-Case. Use the flow template Find Contact for Associated Case from Email-to-Case.
- **[Create a Flow to Link Individuals to Messaging Sessions](https://help.salesforce.com/s/articleView?id=service.messaging_object_linking_flow_template.htm&release=264.0.0&type=5)**  
    Learn more about the person you’re messaging with. Use a flow template to auto-link contacts, leads, employees, or person accounts to your messaging session.
- **[Channel-Object Linking (Beta)](https://help.salesforce.com/s/articleView?id=service.channel_object_linking_parent.htm&release=264.0.0&type=5)**  
    Channel-Object Linking is a legacy tool that links contact records to phone calls, web chat sessions, and messaging sessions in standard Facebook and WhatsApp channels.

#### See Also

- [_Trailhead_: Build Flows with Flow Builder](https://trailhead.salesforce.com/content/learn/trails/build-flows-with-flow-builder)
- [_Salesforce Help_: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)