---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c7728f3c4e9bd2f12bdf89474c008691434a794efdec90d7307665bcd9964b6
title: Launch Behavior of Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/launch_behavior_of_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.launch_behavior_of_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdd83c6df55421557623717d039fd48a588c0de188569e7e9d27f1c02b151478
description: The launch behavior of actions depends on the action that you launch from Action Launcher.
products:
  - Manufacturing
release: "264"
---
# Launch Behavior of Actions

The launch behavior of actions depends on the action that you launch from Action Launcher.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.action_launcher_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Action Launcher in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

## How Actions Open

Screen flow and flow orchestration

The action opens in a subtab for a console app or in a window for a standard navigation app. If you relaunch the action while it’s open in a subtab, then you’re taken to the subtab without any loss to the information entered earlier.

Autolaunched flow and flow orchestration

The action runs in the background when the user confirms the start of an automated flow or flow orchestration.

OmniScript, button- and link-based action or WebLink, and Aura component

The action opens in a subtab. If you relaunch the action while it’s open in a subtab, then you’re taken to the subtab without any loss to the information entered earlier.

Quick action

The action opens in a window.

## How Apps Close

Console app

When you complete a step, the subtab closes. If other subtabs are open, you go to the next subtab. If other subtabs aren’t open, you return to the workspace tab that has the component.

Standard navigation app

When you complete an action, the window closes.