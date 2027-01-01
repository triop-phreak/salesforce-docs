---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccfaeaa642a71796e940920a9c9f1758086f880c16e8d5da4f7df4a68a5080d0
title: Add the Generate Document Component to a Screen Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_invoke_gendoc_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_invoke_gendoc_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f6e5b5591fbcaecab5040fa29732db9961fc06617a39b5f6f1cfca7ce39becc
description: Use the Generate Document component in a Screen Flow to generate and optionally merge documents. Customize the flow to filter templates, select files, and control merge behavior. When generation starts, the component processes the request, shows a preview, and provides download options.
products:
  - Salesforce Document Generation
release: "264"
---
# Add the Generate Document Component to a Screen Flow

Use the Generate Document component in a Screen Flow to generate and optionally merge documents. Customize the flow to filter templates, select files, and control merge behavior. When generation starts, the component processes the request, shows a preview, and provides download options.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19394e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19394e74 ">To invoke Generate Document LWC from a Screen Flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19394e74 ">
              <p>CLM Admin User</p>
              <p>OR</p>
              <p style="margin-bottom:0;">DocGen Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create or open a Screen Flow.
    
    See [Use Screen Flows to Interact with Users](https://help.salesforce.com/s/articleView?id=platform.create_forms_with_screen_flow_components.htm&type=5&language=en_US).
2. Add a Screen element.
3. Drag the **Generate Document** component into the screen.
4. Map flow variables to the component’s input parameters, such as the Output Document Name, Document Template, recordId, and Service Function.
5. To merge documents, add PDF IDs, and pass the list to the component.
6. Save and activate the Screen Flow.
    
    The Flow generates documents as part of a guided process and attaches them to the record.
7. For users to run the Screen Flow from a record page, create a custom action that launches the Flow from the record page.