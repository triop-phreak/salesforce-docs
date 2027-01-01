---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c01db3f5d5efe0eeef2d28be1683a6c24de9682be94386c4f5c8c4cf8c8cfc3a
title: Obtaining an OmniScript URL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_obtaining_an_omniscript_url_233123.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_obtaining_an_omniscript_url_233123.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d9dce0776d29cc3e97b1f95688195a7d42584f10f84cc06147734570defa299
description: After you have created and activated an OmniScript, you must obtain the OmniScript launch URL to invoke the OmniScript in a manual task.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Obtaining an OmniScript URL

After you have created and activated an OmniScript, you must obtain the OmniScript launch URL to invoke the OmniScript in a manual task.

To obtain the OmniScript launch URL:

1. Click the **Vlocity OmniScripts Designer** tab. If the tab is not displayed, click the **All Tabs** plus icon. In the **All Tabs** page, click the **Vlocity OmniScripts Designer** link.
2. In the **Vlocity OmniScripts** page, navigate to the desired OmniScript and, if applicable, expand it to view the latest version.
3. Click the name of the OmniScript to open it.
4. In the top-right corner, click the **How to Launch the Activate Script** button.
5. Select the OmniScript launch URL in the **Standalone** section and click the **Copy to clipboard** button. You may want to paste the URL to a text editor so you can use it in the next step.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    When creating a manual task, remove the org ID and the domain name from the URL.
    
    Launch URL Example:
    
    `https://qexom102.na59.visual.force.com/apex/qexom102_1__OmniScriptUniversalPage?id={0}#/OmniScriptType/ManualTask/OmniScriptSubType/ManualTaskUpdate/OmniScriptLang/English/ContextId/{0}/PrefillDataRaptorBundle//true`
    
    The following is part of the launch URL that you must use when creating a manual task:
    
    ```
    /apex/vlocityins2__OmniScriptUniversalPage?ContextId={0}#/OmniScriptType/VDO/OmniScriptSubType/Credit Check/OmniScriptLang/English/ContextId/{0}/PrefillDataRaptorBundle//true
    ```