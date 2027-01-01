---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ace8c78a4aa79f955d73251fc80adc2aa75d878f83565eadadd74a43b4108cdf
title: Einstein Autofill Setup (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/einstein_autofill_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.einstein_autofill_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 459ec973dc217e10fecf916eace60642d76145840e59acbc749e1120b129c6e1
description: Set up Einstein Autofill to get access to AI-driven recommendations. Make sure that you meet all the prerequisites.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Einstein Autofill Setup (Beta)

Set up Einstein Autofill to get access to AI-driven recommendations. Make sure that you meet all the prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.einstein_autofill_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Einstein Autofill in their Salesforce org through supported editions, add-ons, and permissions.">View product and edition availability</a></td></tr></tbody></table>

Before you set up Einstein Autofill, you must:

- [Set up Einstein generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US)
- [Configure Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_setup.htm&type=5&language=en_US) or [configure the in-app and web notifications](https://help.salesforce.com/s/articleView?id=service.miaw_setup_stages.htm&type=5&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_autofill-264-0-0-production-enus/5ca49737-6c10-4ff1-b3fa-dbfd3d4dbefb/images/icon_note.png)

Note This feature is supported only in English (US). 

- **[Einstein Autofill Editions and Permissions (Beta)](https://help.salesforce.com/s/articleView?id=ind.einstein_autofill_editions_permissions.htm&release=264.0.0&type=5)**  
    Users access Einstein Autofill in their Salesforce org through supported editions, add-ons, and permissions.
- **[Enable Einstein Autofill (Beta)](https://help.salesforce.com/s/articleView?id=ind.einstein_autofill_enable.htm&release=264.0.0&type=5)**  
    Enable Einstein Autofill (Beta) for your org to instantly transform call and chat conversations into form suggestions by using AI-driven recommendations. Use Einstein to generate instant, contextually relevant suggestions.
- **[Add Einstein Autofill Omniscript Component (Beta)](https://help.salesforce.com/s/articleView?id=ind.einstein_autofill_add_omniscript_component.htm&release=264.0.0&type=5)**  
    To generate Einstein Autofill recommendations and customize the Autofill elements, select any Omniscript and use the properties panel to configure the feature.
- **[Action Launcher Creation and Configuration for Einstein Autofill (Beta)](https://help.salesforce.com/s/articleView?id=ind.einstein_autofill_create_action_launcher_deployment.htm&release=264.0.0&type=5)**  
    To give your users quick access to the Einstein Autofill feature, configure the Action Launcher on the record page where the deployment is created. Action Launcher doesn't directly launch, deploy, or search for the Einstein Autofill feature; instead, it launches the Omniscript that embeds the Autofill component. If you already have an Action Launcher deployment, you can add the Omniscript to it.
- **[JSON Schema Example](https://help.salesforce.com/s/articleView?id=ind.einstein_autofill_schema_example.htm&release=264.0.0&type=5)**  
    A JSON Schema defines the structure for the form fields related to autofill use cases