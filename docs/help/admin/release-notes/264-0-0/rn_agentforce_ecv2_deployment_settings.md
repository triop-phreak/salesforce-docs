---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66510d4bf0dde750c8d7a2352b22f389d5bae8cbf5c4a0a6afdf68129e961239
title: Customize Enhanced Chat v2 Snippet Settings with Reusable Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_ecv2_deployment_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_ecv2_deployment_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3220b351213ee35f5c2f26df668dad052947dd1808e19e86a7d4c2b9a5c1d92e
description: Easily customize an Enhanced Chat v2 deployment or apply different snippet settings to pages with a code setting. Add a code setting that contains snippet settings to your deployment. Then reference the code setting in your Enhanced Chat v2 component or your deployment’s code snippet. Code settings load before the chat window and override any matching settings in setup.
products:
  - Cross Cloud
release: "264"
---
# Customize Enhanced Chat v2 Snippet Settings with Reusable Files

Easily customize an Enhanced Chat v2 deployment or apply different snippet settings to pages with a code setting. Add a code setting that contains snippet settings to your deployment. Then reference the code setting in your Enhanced Chat v2 component or your deployment’s code snippet. Code settings load before the chat window and override any matching settings in setup.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** This feature is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting the week of December 7, 2026.

**How:** Upload a JavaScript static resource file that contains Enhanced Chat v2 snippet settings. Then, on the Embedded Service Deployment Settings Setup page for your Enhanced Chat v2 deployment, click **Edit Settings**. In the Code Settings section, click **Add Code Setting**. Give your code setting a name and select the static resource file.

![Code Settings section on the Embedded Service Deployment Settings Setup page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/agentforce/rn_agenforce_ecv2_code_settings.png)

To reference a code setting in Experience Builder, select your Embedded Messaging component and enter the name of the code setting in the property editor. Or, if you're using an external site, reference the code setting by name in your Enhanced Chat v2 deployment’s code snippet.

#### See Also

- [_Salesforce Help_: Create Enhanced Chat v2 Code Settings](https://help.salesforce.com/s/articleView?id=service.enhanced_chat_v2_code_settings.htm&language=en_US)
- [_Enhanced Web Chat Developer Guide_: Settings](https://developer.salesforce.com/docs/service/messaging-web/references/m4w-reference/settingsAPI.html)
- [_Salesforce Help_: Compare Enhanced Chat v1 to Enhanced Chat v2](https://help.salesforce.com/s/articleView?id=service.enhanced_chat_feature_comparison.htm&language=en_US)