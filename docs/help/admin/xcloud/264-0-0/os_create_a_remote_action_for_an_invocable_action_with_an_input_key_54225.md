---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9a661693d8e4cc143e2347dda5a1dcca6877d5bf1a000b7454efb15beccddd5
title: Create a Remote Action Example for an Invocable Action with an Input Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_remote_action_for_an_invocable_action_with_an_input_key_54225.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_remote_action_for_an_invocable_action_with_an_input_key_54225.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdfe843c351321ae95808911094abd7655b0fbaca8ca789892791a99740e599c
description: An Integration Procedure uses a Remote Action to call the emailSimple Invocable Action, which is present in every Salesforce org. Inputs to the Invocable Action are specified in the Integration Procedure in a Remote Option named InvocableInputKey.
products:
  - Omnistudio
release: "264"
---
# Create a Remote Action Example for an Invocable Action with an Input Key

An Integration Procedure uses a Remote Action to call the emailSimple Invocable Action, which is present in every Salesforce org. Inputs to the Invocable Action are specified in the Integration Procedure in a Remote Option named InvocableInputKey.

1. Create a new Integration Procedure.
2. Add a Remote Action component with these settings.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56702e49">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56702e55">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d56702e49 ">
                  <p style="margin-bottom:0;">Remote Class</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d56702e55 ">
                  <p style="margin-bottom:0;">DefaultInvocableAction</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d56702e49 ">
                  <p style="margin-bottom:0;">Remote Method</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d56702e55 ">
                  <p style="margin-bottom:0;">emailSimple</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d56702e49 ">
                  <p style="margin-bottom:0;">Remote Options, Key</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d56702e55 ">
                  <p>InvocableInputKey</p>
                  <p style="margin-bottom:0;">InvocableActionType</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d56702e49 ">
                  <p style="margin-bottom:0;">Remote Options, Value</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d56702e55 ">
                  <p>Input</p>
                  <p style="margin-bottom:0;">decisionTableAction</p>
                </td>

              </tr>
            </tbody>
          </table>
3. Add a Response Action into the Structure panel and select **Return entire JSON output**. If you're using the designer on a managed package, select **Return Full Data JSON**.
4. On the Preview tab, click **Edit as JSON**.
5. In the Input Parameters panel, provide input with this structure, substituting your email:
    
    ```
    {
      "Input": {
        "emailAddresses": "jdoe@example.com",
        "emailSubject": "Invocable Test",
        "emailBody": "This is a test."
      }
    }
    ```
6. Click **Execute**.
    
    If you set up the Integration Procedure correctly, an email titled `[RD] Invocable Test [sent via RD-PRD mail server]` arrives in your Inbox.