---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e70b916a8634e5990acf37cc1f8472e039d80f906e9da3da5b06cbf303135dc0
title: Add a Field Generation Prompt Template to a Lightning Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_add_field_gen_to_lightning_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_add_field_gen_to_lightning_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b121dae18fcd7f608cb91c8169bcaeb8531965bc292e670b3cf516f884d44609
description: Generative AI-enabled fields powered by prompt templates can help users complete their work faster. With a click of a button, your users can quickly populate a record field with useful information, such as a summary of open cases for an account, to facilitate more productive conversations with your customers.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Add a Field Generation Prompt Template to a Lightning Record Page

Generative AI-enabled fields powered by prompt templates can help users complete their work faster. With a click of a button, your users can quickly populate a record field with useful information, such as a summary of open cases for an account, to facilitate more productive conversations with your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124642e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124642e66 ">To access and run prompt templates outside Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124642e66 ">Prompt Template User permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note For users to access generative AI-enabled fields in the Salesforce mobile app, you must first enable [Dynamic Forms on Mobile](https://help.salesforce.com/s/articleView?id=sf.dynamic_forms_on_mobile_enable.htm&type=5&language=en_US).

1. From Setup, enter App Builder in the Quick Find box, then select **Lightning App Builder**.
2. Select an existing Lightning record page, or create a new one.
3. If you’re creating a new record page, drag a Field Section component or a Record Detail component onto the canvas.
    
    Use one of these options, but not both.
    
    - Click the **Fields** tab and add one or more Field Section components to build your record details and fields from scratch. Then drag fields into the Field Section component.
    - Use a Record Detail component to migrate your page to Dynamic Forms and convert the single block of fields into individual field components. Add the Record Detail component to the page, select it, then click **Upgrade Now** in the component panel.
4. If you’re editing an existing record page that’s not already using Dynamic Forms, click the **Record Detail** component on the canvas, then click **Upgrade Now** in the property panel.
5. Click a field on the canvas that supports field generation.
    
    You can add a field generation prompt to writable text, text area, text area (long), and text area (rich) field types. You can’t add a field generation prompt to read-only fields.
    
    ![Add field in Lightning App Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/prompt_builder_lab_add_field.png)
6. In the Einstein Generative AI section of the field properties, select a field generation prompt template to assign to the field.
    
    ![Select prompt template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/prompt_builder_select_field_gen_template.png)
7. Save and activate the page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note You must have the Manage Prompt Templates permission to successfully package Lightning pages that reference prompt templates. Without this permission, package creation succeeds, but the prompt template isn’t included in the package.

#### See Also

- [Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&type=5&language=en_US)
- [Break Up Your Record Details with Dynamic Forms](https://help.salesforce.com/s/articleView?id=platform.dynamic_forms_overview.htm&type=5&language=en_US)