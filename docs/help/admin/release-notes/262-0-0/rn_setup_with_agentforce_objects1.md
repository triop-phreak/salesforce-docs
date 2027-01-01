---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6c10451b3d7611e011a202e5fb39eeae9c1f956b5e8cdbc43a9363b2d0a5bb8
title: Query More Objects in Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_setup_with_agentforce_objects1.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce_objects1.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dd4b537c7181a4a56118f7f9df02c39c41387afa26a30c9dcbccdd0e86a9b70
description: Use natural language to get information about 18 more Setup objects via the Setup agent, making it faster to audit your org’s settings and understand relationships between different Setup components. For example, ask the Setup agent about connected apps, permission sets, or bot configurations without navigating through multiple Setup pages.
products:
  - Cross Cloud
release: "262"
---
# Query More Objects in Setup with Agentforce

Use natural language to get information about 18 more Setup objects via the Setup agent, making it faster to audit your org’s settings and understand relationships between different Setup components. For example, ask the Setup agent about connected apps, permission sets, or bot configurations without navigating through multiple Setup pages.

**Where:** This feature is available in Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** This change takes effect in June 2026.

**How:** The Setup agent now has read access to these objects, but can’t create, update, or delete them. Items with an asterisk (\*) don’t appear in list views.

- [BotDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_botdefinition.htm)
- [BotVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_botversion.htm)\*
- [ConnectedApplication](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_connectedapplication.htm)
- [CustomPermission](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_custompermission.htm)\*
- [DecisionTable](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_decisiontable.htm)\*
- [DecisionTableParameter](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_decisiontable.htm#DecisionTableParameter)\*
- [ExternalClientApplication](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_externalclientapplication.htm)
- GenComputingSummaryDef\*
- InsBillingConfig\*
- LightningOutAppComponent\*
- LightningOutAppDeployment
- LightningOutAppHost
- [MessagingChannel](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingchannel.htm)\*
- ObjectFieldValueMapping\*
- [PermissionSetGroupComponent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_permissionsetgroupcomponent.htm)\*
- [PermissionSetTabSetting](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_permissionsettabsetting.htm)\*
- [RelationshipGraphDefVersion](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_relationshipgraphdefinition.htm#subtype_RelationshipGraphDefVersion)\*
- [StaticDynamicValMapping](https://developer.salesforce.com/docs/atlas.en-us.agentforce_it_service_dev_guide.meta/agentforce_it_service_dev_guide/tooling_api_objects_staticdynamicvalmapping.htm)\*