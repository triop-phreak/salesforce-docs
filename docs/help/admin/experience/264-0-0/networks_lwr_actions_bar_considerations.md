---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 987f6eb604a8006db50a39fa2aee6f4b152eb7266c5e647d93fec46a130c87dc
title: Actions Bar Considerations in LWR Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_lwr_actions_bar_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_lwr_actions_bar_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67228193bf943145a09a1ce09ed6910eb7c05cd588736a29b6e8ed52f181b0e5
description: With the Actions Bar component, users can take action on Salesforce data directly from your LWR site. But before you add actions to LWR sites, it’s important to understand the limitations.
products:
  - Experiences
release: "264"
---
# Actions Bar Considerations in LWR Sites

With the Actions Bar component, users can take action on Salesforce data directly from your LWR site. But before you add actions to LWR sites, it’s important to understand the limitations.

## Supported Actions

The Actions Bar component supports these action types.

- The Edit standard action
- Create a Record, Update a Record, and headless Lightning web component quick actions

Lightning web component quick actions are available for record home objects that are enabled for LWC. If you can’t create actions with the Lightning web component action type, they’re not currently supported for that object. See [Create a Lightning Web Component Action](https://help.salesforce.com/s/articleView?id=lightning_web_component_actions_create.htm&language=en_US).

## Action Overrides

Action overrides for standard actions aren’t available in LWR sites. If you override the Edit standard action with a Lightning component, the default layout is used. If you override the Edit standard action with a Visualforce page, the action doesn’t appear for your site users.

## Lightning Page Navigation with Lightning Web Component Quick Actions

To use the `lightning-navigation` service in a Lightning web component, include a target in your LWR site.

## Updating Quick Action Names

If you change the API name of a quick action after you add it to your site, the action doesn’t appear for your site users. Remove the action from the Actions Bar component, and then add it back.

## Deleting Quick Actions

When you delete a quick action that’s used in an LWR site, you don’t see a warning that the action is in use. Deleted actions don’t appear for your site users.