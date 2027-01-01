---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be0ab4d4e54c493adb793f3b360a8fbea90e0defe14ceea98dae350fb9cfea69
title: Update the insRecordEditor Class Name in the insQuote Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_extend_the_insquote_lightning_web_component_614176.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_extend_the_insquote_lightning_web_component_614176.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a432e22da8ab2a32083fad6a741c05168aea13b9019e8906d7354ad79c5b48ee
description: After you extend the insRecordEditor Lightning web component for use with the OmniScript, add the name of your extended insRecordEditor to the insQuote Lightning web component HTML file.
products:
  - Insurance
release: "264"
---
# Update the insRecordEditor Class Name in the insQuote Lightning Web Component

After you extend the `insRecordEditor` Lightning web component for use with the OmniScript, add the name of your extended `insRecordEditor` to the `insQuote` Lightning web component HTML file.

1. Clone the insQuote Lightning web component and give the clone a new name.
2. Open the cloned version of the Lightning web component in Salesforce DX.
3. Extend the insRecordEditor Lightning web component based on your business requirements. For guidance, see [Extend Vlocity Lightning Web Components](https://help.salesforce.com/s/articleview?id=xcloud.os_extend_vlocity_lightning_web_components.htm&type=5).
4. Open the HTML file.
5. In this line, replace all instances of `ins-record-editor` with the name of your custom extended record editor component:
    
    ```
    <c-ins-record-editor class="vloc-ins-record-editor" in-debug-mode={inDebugMode} rule-context={ruleContext} root-channel={rootChannel} title={recordEditorTitle} editor-config={editorConfig} record-id={recordId} theme={theme}></c-ins-record-editor> 
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    Be sure to use kebab case because that's what HTML understands.
6. Save the HTML file of your extended Lightning web component and [deploy](https://help.salesforce.com/s/articleview?id=xcloud.os_deploy_lightning_web_components.htm&type=5) it into your org.