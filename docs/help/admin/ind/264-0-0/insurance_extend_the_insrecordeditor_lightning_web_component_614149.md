---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6aae635b8499790e1221eb2bbb8189f3a75f3d6d198672e8e3606bf7f6a68326
title: Extend the insRecordEditor Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_extend_the_insrecordeditor_lightning_web_component_614149.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_extend_the_insrecordeditor_lightning_web_component_614149.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7327bc7c773859c1e1e61e051993fed2751ca3a2e9e7f1d9e9424364fe26b67b
description: The insRecordEditor Lightning web component is one of the Lightning web components the Quote UI uses to display the window for adding and modifying an insured item on a quote. To get insRecordEditor to find and use the OmniScript that adds and modifies insured items, you need to extend this component.
products:
  - Insurance
release: "264"
---
# Extend the insRecordEditor Lightning Web Component

The `insRecordEditor` Lightning web component is one of the Lightning web components the Quote UI uses to display the window for adding and modifying an insured item on a quote. To get `insRecordEditor` to find and use the OmniScript that adds and modifies insured items, you need to extend this component.

1. Open the cloned copy of the Lightning web component in Salesforce DX.
2. Follow the steps in [Extend OmniStudio Vlocity Lightning Web Components](https://help.salesforce.com/s/articleview?id=xcloud.os_extend_omnistudio_lightning_web_components_58224.htm&type=5) to extend the component correctly, including replacing the `<c>` namespace instances.  to extend the component correctly, including replacing the `<c>` namespace instances.
3. Open the HTML file in your extended component.
4. Locate this section of the code:
    
    ```
    <template if:true={showEditorForm}>                        
        <!-- Remove error message below and replace with custom process-->                       
        <div class="slds-has-error slds-m-top_none slds-align_absolute-center">                           
            <div class="slds-form-element__help" {customLabels.InsQuoteCustomProcessMessage
            </div>                        
        </div>                    
    </template>
    ```
5. Replace the error message with the OmniScript markup you copied to your clipboard in [Create an OmniScript](https://help.salesforce.com/s/articleView?id=ind.insurance_create_an_omniscript_to_add_and_modify_insured_items_614121.htm&release=264.0.0&type=5 "Create a Lightning web component-based OmniScript for your users to use when they add and modify insured items to quotes.").
6. Save the HTML file of your extended Lightning web component and [deploy](https://help.salesforce.com/s/articleview?id=xcloud.os_deploy_lightning_web_components.htm&type=5) it into your org.