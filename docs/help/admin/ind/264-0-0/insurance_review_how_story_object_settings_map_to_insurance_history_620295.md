---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2bce81f1cb52ca2432941dd8e3dac1ff855f82b4a68f4bb929eed3cb255b589
title: Review How Story Object Settings Map to Insurance History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_review_how_story_object_settings_map_to_insurance_history_620295.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_review_how_story_object_settings_map_to_insurance_history_620295.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12fd8ca7169bf6d4df70f01ba7f5c39ff2b7c6b98732488d9da74f087c6323ac
description: The DP_CUSTOM_InsStoryObjectConfiguration DataPack includes story object settings that map to different Claim History types.
products:
  - Insurance
release: "264"
---
# Review How Story Object Settings Map to Insurance History

The `DP_CUSTOM_InsStoryObjectConfiguration` DataPack includes story object settings that map to different Claim History types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147476e39">
              <p style="margin-bottom:0;">Story Object Setting</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147476e45">
              <p style="margin-bottom:0;">Insurance History Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Story Object Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d147476e39 ">
              <p style="margin-bottom:0;" id="insurance_review_how_story_object_settings_map_to_insurance_history_620295__uuid-f5ad8081-d98d-6c5c-6b65-5666c7262e65_para-idm3303246905256198"><a name="insurance_review_how_story_object_settings_map_to_insurance_history_620295__uuid-f5ad8081-d98d-6c5c-6b65-5666c7262e65_para-idm3303246905256198"><!-- --></a>
                <code>Claim_EmailMessage</code>
              </p>
            </td>

            <td data-label="Insurance History Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d147476e45 ">
              <p>Email.</p>
              <p style="margin-bottom:0;" id="insurance_review_how_story_object_settings_map_to_insurance_history_620295__uuid-f5ad8081-d98d-6c5c-6b65-5666c7262e65_para-idm3304870357884296"><a name="insurance_review_how_story_object_settings_map_to_insurance_history_620295__uuid-f5ad8081-d98d-6c5c-6b65-5666c7262e65_para-idm3304870357884296"><!-- --></a>Appears in a two-column format, with a <strong class="uicontrol">From</strong> section on the left and a <strong class="uicontrol">To</strong> section on the right. The message body appears underneath.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Story Object Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d147476e39 ">
              <p style="margin-bottom:0;" id="insurance_review_how_story_object_settings_map_to_insurance_history_620295__uuid-f5ad8081-d98d-6c5c-6b65-5666c7262e65_para-idm3306493810512394"><a name="insurance_review_how_story_object_settings_map_to_insurance_history_620295__uuid-f5ad8081-d98d-6c5c-6b65-5666c7262e65_para-idm3306493810512394"><!-- --></a>
                <code>Claim_Task</code>
              </p>
            </td>

            <td data-label="Insurance History Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d147476e45 ">
              <p id="insurance_review_how_story_object_settings_map_to_insurance_history_620295__uuid-f5ad8081-d98d-6c5c-6b65-5666c7262e65_para-idm3308117263140492"><a name="insurance_review_how_story_object_settings_map_to_insurance_history_620295__uuid-f5ad8081-d98d-6c5c-6b65-5666c7262e65_para-idm3308117263140492"><!-- --></a>Task.</p>
              <p style="margin-bottom:0;" id="insurance_review_how_story_object_settings_map_to_insurance_history_620295__uuid-f5ad8081-d98d-6c5c-6b65-5666c7262e65_para-idm3309740715768590"><a name="insurance_review_how_story_object_settings_map_to_insurance_history_620295__uuid-f5ad8081-d98d-6c5c-6b65-5666c7262e65_para-idm3309740715768590"><!-- --></a>Shows the task's subject and its description, which you can expand or collapse.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Story Object Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d147476e39 ">
              <p style="margin-bottom:0;">
                <code>Claim_TrackingEntry</code>
              </p>
            </td>

            <td data-label="Insurance History Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d147476e45 ">
              <p>Event.</p>
              <p>Events include steps within a claim’s workflow, such as Claim Opened, Claim Assigned, and Claim Closed. Events are configured in Process Builder as Tracking Entry records.</p>
              <p style="margin-bottom:0;">In Process Builder, you can configure custom labels for the Tracking Entry values that appear as events on a History tab. See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_configure_history_timelines_with_insurance_history_lwc.htm&amp;release=264.0.0&amp;type=5" title="You can configure the Insurance History Lightning web component (LWC) to display a timeline of quote, claim, or policy activity in a single, chronological feed that's easy to scan and drill into. See essential activity at a glance and expand content like notes and emails to dive into more detail.">Configure History Timelines with Insurance History LWC</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Story Object Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d147476e39 ">
              <p style="margin-bottom:0;">
                <code>Claim_ContentDocument</code>
              </p>
            </td>

            <td data-label="Insurance History Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d147476e45 ">
              <p>Document.</p>
              <p style="margin-bottom:0;" id="insurance_review_how_story_object_settings_map_to_insurance_history_620295__uuid-f5ad8081-d98d-6c5c-6b65-5666c7262e65_para-idm3303289763331292"><a name="insurance_review_how_story_object_settings_map_to_insurance_history_620295__uuid-f5ad8081-d98d-6c5c-6b65-5666c7262e65_para-idm3303289763331292"><!-- --></a>This setting works with the GetContentDocumentAsStory Apex class. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Story Object Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d147476e39 ">
              <p style="margin-bottom:0;">
                <code>Claim_ContentNote</code>
              </p>
            </td>

            <td data-label="Insurance History Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d147476e45 ">
              <p>Note.</p>
              <p style="margin-bottom:0;" id="insurance_review_how_story_object_settings_map_to_insurance_history_620295__uuid-f5ad8081-d98d-6c5c-6b65-5666c7262e65_para-idm3303289763395530"><a name="insurance_review_how_story_object_settings_map_to_insurance_history_620295__uuid-f5ad8081-d98d-6c5c-6b65-5666c7262e65_para-idm3303289763395530"><!-- --></a>This setting works with the GetContentNoteAsStory Apex class. To set up this class, see <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_notes_claim_history_timelines.htm&amp;release=264.0.0&amp;type=5" title="Add and deploy an Apex class called GetContentNoteAsStory for use with the Claim_ContentNote story object configuration setting.">Bring Notes into Claim History Timelines</a>. This setting requires you to enable notes. From Setup, in the Quick Find box, enter <kbd>Notes Settings</kbd>, and then select <strong class="uicontrol">Notes Settings</strong>. Confirm <strong class="uicontrol">Enable Notes</strong> is selected. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Story Object Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d147476e39 ">
              <p style="margin-bottom:0;">
                <code>Claim_ProcessInstanceStep</code>
              </p>
            </td>

            <td data-label="Insurance History Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d147476e45 ">
              <p>Step within a workflow process (for example, approval requests).</p>
              <p style="margin-bottom:0;" id="insurance_review_how_story_object_settings_map_to_insurance_history_620295__uuid-f5ad8081-d98d-6c5c-6b65-5666c7262e65_para-idm3303289763848500"><a name="insurance_review_how_story_object_settings_map_to_insurance_history_620295__uuid-f5ad8081-d98d-6c5c-6b65-5666c7262e65_para-idm3303289763848500"><!-- --></a>This setting works with the GetProcessInstanceStepAsStory Apex class. </p>
            </td>

          </tr>
        </tbody>
      </table>

You can reconfigure these settings, use them as templates for other story object settings, and add new story object settings to suit your needs. See [Configure History Timelines with Insurance History LWC](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_history_timelines_with_insurance_history_lwc.htm&release=264.0.0&type=5 "You can configure the Insurance History Lightning web component (LWC) to display a timeline of quote, claim, or policy activity in a single, chronological feed that's easy to scan and drill into. See essential activity at a glance and expand content like notes and emails to dive into more detail.").