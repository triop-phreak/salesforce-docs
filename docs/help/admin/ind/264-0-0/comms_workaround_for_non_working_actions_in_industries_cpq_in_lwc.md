---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b742a491849d06315e63555d55761cc4b7c25a8e3d4feaae54073b87db4ebf4
title: Workaround for Non-Working Actions in Industries CPQ in LWC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_workaround_for_non_working_actions_in_industries_cpq_in_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_workaround_for_non_working_actions_in_industries_cpq_in_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11cbd53cc8f8a112af997e4ebfe57198fdd66c25c01079d8451bf117f5a366be
description: Some actions (Amendment History and Status Notifications) require a namespace definition to work properly. To make these actions work, include the namespace within the action's target URL. After this edit, the datapack system tokenizes the namespace so that the action's URL works across deployments.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Workaround for Non-Working Actions in Industries CPQ in LWC

Some actions (Amendment History and Status Notifications) require a namespace definition to work properly. To make these actions work, include the namespace within the action's target URL. After this edit, the datapack system tokenizes the namespace so that the action's URL works across deployments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

If the isVirtualItem flag is enabled for an offer bundle in Product Designer, the item appears as a virtual product in the Cart UI regardless of its cardinality override. This is the expected behavior for virtual items.

Before You Begin

- Configure your org for LWC CPQ. See [Deploy Industries CPQ in LWC with Standard OmniStudio](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_enabled.htm&release=264.0.0&type=5 "This section applies to customers who are using OmniStudio Standard with Managed package runtime turned off and OmniStudio Metadata API turned on.") or [Deploy Industries CPQ in LWC with Managed Package Omnistudio](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_disabled.htm&release=264.0.0&type=5 "This section applies to customers deploying Managed Package runtime components, regardless of whether they have an Omnistudio license. For these customers, the runtime components are added to a custom object. It also applies to customers who have an Omnistudio license and are using the standard runtime CPQ; in this case, the components are added to a standard object.").

When triggering an action URL from a managed page without defining a full URL or a namespace, the system assumes the page is within the same namespace. But because the flexipages are manually deployed the using DX tool, the system can't resolve the namespace in the action URL.

1. From the App Launcher, search for and open Vlocity Actions.
2. Search for and open a non-working action, such Amendment History.
3. In the Target URL field, edit the URL to add the namespace with the `apex/nsprefix__pagename`format.
    
    For example, the URL `/apex/OrderRelationshipVisualization?id={0}` is modified to `/apex/vlocity_cmt__OrderRelationshipVisualization?id={0}`.
4. Click **Save**.
5. Repeat steps 2–4 for the Status Notifications action.