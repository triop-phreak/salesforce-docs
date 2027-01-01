---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39668b6f743c58849d67426d88b83a6cc726c2d5ab2a15203bbcc4eec5104e21
title: Add a Competitive Analysis Section to an Existing Account Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_add_a_new_section_to_a_document_when_you_update_a_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_add_a_new_section_to_a_document_when_you_update_a_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6e7959b9f5381107d1cb3b16e4fa9b5d56b2b93d7f916b4f1c9d7430850cb7f
description: Use Flow Builder to automatically add a section to the document associated a record each time the record is updated. For example, if you create an Account Plan template and associate it with the Account object, you can use the Edit Quip Document action to add a Competitive Analysis section.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Add a Competitive Analysis Section to an Existing Account Plan

Use Flow Builder to automatically add a section to the document associated a record each time the record is updated. For example, if you create an Account Plan template and associate it with the Account object, you can use the Edit Quip Document action to add a Competitive Analysis section.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20769e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e52 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e52 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e52 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e52 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. Open Flow Builder.
    
    From Setup, you can type Flows in the Quick Find box, select **Flows**, and then click **New Flow**.
2. In the New Flow dialog box, select **Record-Triggered Flow**, and then click **Create**.
    
    ![New Flow dialog box with Record-Triggered Flow selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_flow_builder_export_to_pdf.png)
3. Fill in the fields using the following values, and then click **Done**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:22.98850574712644%">
              <col style="width:77.01149425287358%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20769e144">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20769e147">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e144 ">Object</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e147 ">Object associated with the document that you want to add content to, for example,
                  <kbd>Account</kbd>.
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e144 ">Trigger the Flow When</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e147 ">A record is created or updated</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e144 ">Condition Requirements</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e147 ">
                  <p>None</p>
                  <p style="margin-bottom:0;">Alternatively, you can create a custom field on the object and set the
                    Condition Requirements to check for an update to the custom field.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e144 ">Run the Flow</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e147 ">After the record is saved</td>

              </tr>
            </tbody>
          </table>
4. In the Flow Builder canvas, add the **Edit Quip Document** action.
    
    ![New Action dialog box](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_edit_document_action.png)
5. In the New Action dialog box, fill in the fields, and then click **Done**.
    
    For example, to replace a section titled Section A with a section titled Competitive Analysis, enter the following values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:21.50537634408602%">
              <col style="width:78.49462365591397%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20769e243">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20769e246">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e243 ">Label</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e246 ">A name for the action, for example, <kbd>Edit Doc</kbd></td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e243 ">Content Location</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e246 ">Location where you want to add content. For example, to replace an existing section,
                  enter <kbd>replace_section</kbd>.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e243 ">Document URL</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e246 ">Link to the document where you’re adding the document range. For example, to specify
                  the document in the Quip Document URL field on a record, enter
                  <kbd>{!$Record.Quip_URL__c}</kbd>.
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e243 ">Document Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e246 ">
                  <kbd>document</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e243 ">Content</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e246 ">
                  <p>The content to add to the document, for example:</p>
                  <p><kbd>&lt;h2&gt;Competitive
                      Analysis&lt;/h2&gt;&lt;p&gt;Specify the strengths and weaknesses of current and potential
                      competitors.&lt;/p&gt;</kbd></p>
                  <p style="margin-bottom:0;">Set the field to Include.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e243 ">Content Format</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e246 ">
                  <kbd>html</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e243 ">Section Match Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e246 ">
                  <kbd>prefix</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e243 ">Section Style</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e246 ">
                  <kbd>heading</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e243 ">Section Text</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e246 ">
                  <kbd>Section A</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e243 ">Section Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e246 ">
                  <kbd>textmatch</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e243 ">Document Link</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20769e246 ">
                  <kbd>{!$Record.Quip_URL__c}</kbd>
                </td>

              </tr>
            </tbody>
          </table>
6. Connect the start of the flow to the action.
7. Click **Save**.
8. Activate the flow.
    
    The next time an Account record associated with the Account Plan is updated, a new Competitive Analysis section appears in the Account Plan.