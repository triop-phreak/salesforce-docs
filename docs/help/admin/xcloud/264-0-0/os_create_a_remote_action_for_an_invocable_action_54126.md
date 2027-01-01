---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2eef37f27f8e4ce20c62e2a6275a46316de72bc6dd6077becf8f03379478bf43
title: Create a Remote Action Example for an Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_remote_action_for_an_invocable_action_54126.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_remote_action_for_an_invocable_action_54126.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6228c2e9b640a5894a47170148d123d7e319ef1b5def6d85e7278261e803359c
description: This example Integration Procedure uses a Remote Action to call the emailSimple Invocable Action, which is present in every Salesforce org. Inputs to the Invocable Action are specified in the Integration Procedure as Additional Input.
products:
  - Omnistudio
release: "264"
---
# Create a Remote Action Example for an Invocable Action

This example Integration Procedure uses a Remote Action to call the emailSimple Invocable Action, which is present in every Salesforce org. Inputs to the Invocable Action are specified in the Integration Procedure as Additional Input.

1. Create a new Integration Procedure.
2. Add a Remote Action component with these settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25512e49">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25512e55">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25512e49 ">
                  <p style="margin-bottom:0;">Remote Class</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d25512e55 ">
                  <p style="margin-bottom:0;">DefaultInvocableAction</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25512e49 ">
                  <p style="margin-bottom:0;">Remote Method</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d25512e55 ">
                  <p style="margin-bottom:0;">emailSimple</p>
                </td>

              </tr>
            </tbody>
          </table>
3. Under Additional Input, add these key-value pairs:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25512e117">
                  <p style="margin-bottom:0;">Key</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25512e123">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d25512e117 ">
                  <p style="margin-bottom:0;">emailAddresses</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d25512e123 ">
                  <p style="margin-bottom:0;">%SendTo%</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d25512e117 ">
                  <p style="margin-bottom:0;">emailSubject</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d25512e123 ">
                  <p style="margin-bottom:0;">%Subject%</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d25512e117 ">
                  <p style="margin-bottom:0;">emailBody</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d25512e123 ">
                  <p style="margin-bottom:0;">%Message%</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Add a Response Action into the Structure panel and select **Return entire JSON output**. If you're using the designer on a managed package, select **Return Full Data JSON**.
5. Go to the Preview tab.
6. Under Input Parameters, add these key-value pairs:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25512e219">
                  <p style="margin-bottom:0;">Key</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25512e225">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d25512e219 ">
                  <p style="margin-bottom:0;">SendTo</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d25512e225 ">
                  <p style="margin-bottom:0;">(your email)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d25512e219 ">
                  <p style="margin-bottom:0;">Subject</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d25512e225 ">
                  <p style="margin-bottom:0;">Invocable Test</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d25512e219 ">
                  <p style="margin-bottom:0;">Message</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d25512e225 ">
                  <p style="margin-bottom:0;">This is a test.</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Click **Execute**.
    
    If you set up the Integration Procedure correctly, an email titled `[RD] Invocable Test [sent via RD-PRD mail server]` arrives in your Inbox.