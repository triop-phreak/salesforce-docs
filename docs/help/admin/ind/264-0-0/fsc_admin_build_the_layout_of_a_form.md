---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48ed2630d797e1707b8c4bdef58d1d0142c879b1aabfc00330b83f1dcea29e11
title: Customize a Discovery Framework Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_build_the_layout_of_a_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_build_the_layout_of_a_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed59d537e397d6bd91e40aa01d069ddc1bbc4a618a8028378ae7fd7e7b3f0841
description: Use Omniscript Designer to drag form elements into position. Preview elements in steps, customize properties, and access contextual guidance to discover and learn about functionality while creating your script.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Customize a Discovery Framework Omniscript

Use Omniscript Designer to drag form elements into position. Preview elements in steps, customize properties, and access contextual guidance to discover and learn about functionality while creating your script.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4204e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4204e60 ">To edit Discovery Framework Omniscripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4204e60 "><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View
                permissions information</a>.</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Omniscripts**.
2. Change the list view to **All Omniscripts**.
3. Select an Omniscript.
    
    The Omniscript opens in the Omniscript Designer on a new tab. In the Header, you can view high-level metadata about the Omniscript such as Type, SubType, Version, Language, and Activation status.
4. To add more questions to the form, at the upper-right corner of the form, click **Edit Form**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/images/icon_note.png)
    
    Note When you're working with Discovery Framework Omniscripts, it's important to make sure that they are always up-to-date with the latest active question versions. If you create a new active version of a question that's used in an Omniscript, or if some questions in the Omniscript are no longer in the active version, you must update the Omniscript. To do this, click **Edit Form** at the upper-right corner and then click **OK**. This action refreshes the Omniscript with the latest active question versions.
5. From the Navigation panel, access and navigate between active and inactive actions, steps, and step elements.
6. To preview and configure elements, on the canvas, expand the steps.
7. To build your scripts, drag the action, display, function, group, and input elements, and entire Omniscripts from the Build panel onto the canvas.
    
    Enhance the form by dragging the required elements from the palette onto the form.
8. In the Properties panel, either configure the properties for action, display, function, group, input, and embeddable Omniscript elements in the UI or edit the properties as JSON values.
9. In the Setup panel, configure optional script-wide settings.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/images/icon_note.png)
    
    Note For Discovery Framework Omniscripts, usageType is a reserved keyword. You can’t use usageType as a key value in Omniscript Data JSON. For example, you can’t use usageType in Assessment Question names, Data Mapper outputs, and so on.

#### See Also

- [Considerations for Working with Discovery Framework and Assessments](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_considerations_for_creating_questions.htm&release=264.0.0&type=5 "Understand considerations related to working with assessment questions and Discovery Framework Omniscripts.")