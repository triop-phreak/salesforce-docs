---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6c1d753b731a4ade33eab6b747a17996d7a02540c9ce29fc5f32cc505c3c74e
title: Enable and Configure the Summary Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tear_sheets_enable_and_configure_summary_document.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tear_sheets_enable_and_configure_summary_document.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98cb0de75d5cf28631b0831aad508a8052cb0fb574ae4103bce06e0af23f6cf0
description: Help your users access information quickly and easily and be better prepared for client meetings. The Summary Document component uses the capabilities of the Document Generation feature to generate documents that use the specified sample Server-Side OmniScripts. You can also create your own OmniScripts to generate documents.
products:
  - Financial Services
release: "264"
---
# Enable and Configure the Summary Document

Help your users access information quickly and easily and be better prepared for client meetings. The Summary Document component uses the capabilities of the Document Generation feature to generate documents that use the specified sample Server-Side OmniScripts. You can also create your own OmniScripts to generate documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where <span>Financial Services Cloud</span> is enabled, and OmniStudio Winter '23 or later with DocGen functionality is installed.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d266448e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d266448e63 ">To enable and configure the Summary Document feature:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d266448e63 ">
              <ul>
                <li>Financial Services Cloud Extension OR FSC Sales</li>

                <li>Customize Application</li>

                <li>OmniStudio Admin</li>

                <li>DocGenDesigner or DocGenRuntime</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that:

- The Managed Package Runtime OmniStudio setting is turned off.
- The OmniStudio managed package version 240.1 or later is installed.

1. Update field-level security.
    1. In Setup, go to **Object Manager**.
    2. Locate each of the objects listed in this task and click **Fields & Relationships**.
    3. For each object and field, update the field-level security as shown in this table for all the profiles that use Summary Document component.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d266448e158">OBJECT</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d266448e161">FIELD</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d266448e164">FIELD-LEVEL SECURITY</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="OBJECT" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d266448e158 ">Document Generation Process</td>

                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d266448e161 ">RequestText</td>

                    <td data-label="FIELD-LEVEL SECURITY" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d266448e164 ">For the profiles using Summary Document component, select
                      <strong class="uicontrol">Visible</strong> and deselect
                      <strong class="uicontrol">Read-Only</strong>.
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d266448e161 ">ResponseText</td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d266448e161 ">ReferenceObject</td>

                  </tr>
                  <tr class="">
                    <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d266448e158 ">Document Template</td>

                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d266448e161 ">UsageType</td>

                    <td data-label="FIELD-LEVEL SECURITY" class="slds-cell-wrap" style="vertical-align:top;" headers="d266448e164 ">For the profiles using Summary Document component, select
                      <strong class="uicontrol">Visible</strong> and deselect
                      <strong class="uicontrol">Read-Only</strong>.
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d266448e158 ">Document Template Content Doc</td>

                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d266448e161 ">LatestContentVersionId</td>

                    <td data-label="FIELD-LEVEL SECURITY" class="slds-cell-wrap" style="vertical-align:top;" headers="d266448e164 ">For the profiles using Transaction Dispute Management, select
                      <strong class="uicontrol">Visible</strong> and deselect
                      <strong class="uicontrol">Read-Only</strong>.
                    </td>

                  </tr>
                </tbody>
              </table>
2. Enable the Summary Document setting:
    1. From Setup, in the Quick Find box, enter General Settings, and then under Financial Services, select **General Settings**.
    2. Turn on **Summary Document**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note To enable the Summary Document setting, your org must have the Doc Gen org permission enabled. This permission is different from the DocGenDesigner permission set. If you want org-wide access, ask your Salesforce Account Executive to provision the DocGen add-on license for your org.
3. Add the Summary Document component to the Account, Contact, or Financial Deal record page layout:
    1. On the record page, click the Setup icon, and then select **Edit Page**.
    2. Drag the Summary Document component to the page.
4. Specify the Server-Side OmniScript that the component uses to generate documents:
    1. To use the file-based sample Server-Side OmniScript to generate documents, in the component’s properties pane, for Type, select Tearsheet, and for SubType, select ServerSide.
    2. If you want to use your own OmniScript to generate documents, in the component’s properties pane, provide your OmniScript’s Type and SubType values.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note You can use your own OmniScript to generate documents only for document templates whose Usage Type is Tearsheets. Learn more about OmniStudio Document Generation Document Templates in [Salesforce Help](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_document_templates_392430.htm&language=en_US).
5. Optionally, enter a custom title for the Summary Document component:
    1. On the record page, from Setup, select **Edit Page**.
    2. Select the Summary Document component by clicking the component.
    3. In the properties pane, in the Custom Component Name field, enter a name for the component.
6. Save your changes.

#### See Also

- [OmniStudio Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_server_side_document_generation_391775.htm&language=en_US)