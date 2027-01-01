---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86cc6e1329db70d7ea6714f048689b4f318573587ccfee98d7f16a85f7c26b44
title: Use Unified Catalog with Action Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/add_action_launcher_to_uc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.add_action_launcher_to_uc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9df3d6ac0bbf04be31e09aef3f46cb569a795709cd0c8ec54b14a0ce53c40387
description: Make Unified Catalog service processes available in Action Launcher so that service reps can find and start them from a Lightning record page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Use Unified Catalog with Action Launcher

Make Unified Catalog service processes available in Action Launcher so that service reps can find and start them from a Lightning record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">Unified Catalog Editions and Permissions.</a></td></tr></tbody></table>

First, add the Action Launcher component to the Lightning record page. See [Add the Action Launcher Component to a Page](https://help.salesforce.com/s/articleView?id=ind.add_the_action_launcher_component_to_a_page.htm&type=5&language=en_US).

Before using Unified Catalog with Action Launcher, [turn on Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&language=en_US) and configure the required context definitions. See [Context Definitions for Unified Catalog](https://help.salesforce.com/s/articleView?id=ind.uc_context_definitions_for_unified_catalog.htm&release=264.0.0&type=5 "Use context definitions to collect data for objects other than the primary process type: Case, Incident, or Service Request. Context definitions make detailed information available for fulfillment and reporting on the appropriate related records.").

1. In Lightning App Builder, open the Lightning record page that contains Action Launcher.
2. Select the **Action Launcher** component.
3. In the component properties pane, from Action Launcher Configuration, select **Unified Catalog**.
4. From Service Catalog, select a service catalog, and then select an expression set.
5. Save your changes.

Action Launcher shows the Unified Catalog service processes available from the selected service catalog.