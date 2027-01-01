---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eeacb1f1509d5f2c7f26bdacb3330718ef4fef833959439af047f0856110ef66
title: Create a Remote Action for an Invocable Action (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_remote_action_for_an_invocable_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_remote_action_for_an_invocable_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4148f1c390f28c17ad16713ed38656a95374ffd6eb5da74915d3c0a055dd49bc
description: For the managed package runtime, an Integration Procedure uses a Remote Action to call the emailSimple Invocable Action, which is present in every Salesforce org. Inputs to the Invocable Action are specified in the Integration Procedure as Additional Input.
products:
  - Omnistudio
release: "264"
---
# Create a Remote Action for an Invocable Action (Managed Package)

For the managed package runtime, an Integration Procedure uses a Remote Action to call the emailSimple Invocable Action, which is present in every Salesforce org. Inputs to the Invocable Action are specified in the Integration Procedure as Additional Input.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From the Omnistudio Integration Procedures tab, click **New**.
2. Provide an **Integration Procedure Name**, a **Type**, and a **SubType**, and click **Save**.
3. Drag a Remote Action component into the Structure panel and give it these settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149489e82">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149489e88">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d149489e82 ">
                  <p style="margin-bottom:0;">Remote Class</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d149489e88 ">
                  <p style="margin-bottom:0;">DefaultInvocableAction</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d149489e82 ">
                  <p style="margin-bottom:0;">Remote Method</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d149489e88 ">
                  <p style="margin-bottom:0;">emailSimple</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Under Additional Input, add these Key/Value pairs:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149489e150">
                  <p style="margin-bottom:0;">Key</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149489e156">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d149489e150 ">
                  <p style="margin-bottom:0;">emailAddresses</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d149489e156 ">
                  <p style="margin-bottom:0;">%SendTo%</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d149489e150 ">
                  <p style="margin-bottom:0;">emailSubject</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d149489e156 ">
                  <p style="margin-bottom:0;">%Subject%</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d149489e150 ">
                  <p style="margin-bottom:0;">emailBody</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d149489e156 ">
                  <p style="margin-bottom:0;">%Message%</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Drag a Response Action into the Structure panel and check **Return Full Data JSON**.
6. Go to the Preview tab.
7. Under Input Parameters, add these Key/Value pairs:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149489e249">
                  <p style="margin-bottom:0;">Key</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149489e255">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d149489e249 ">
                  <p style="margin-bottom:0;">SendTo</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d149489e255 ">
                  <p style="margin-bottom:0;">(your email)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d149489e249 ">
                  <p style="margin-bottom:0;">Subject</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d149489e255 ">
                  <p style="margin-bottom:0;">Invocable Test</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d149489e249 ">
                  <p style="margin-bottom:0;">Message</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d149489e255 ">
                  <p style="margin-bottom:0;">This is a test.</p>
                </td>

              </tr>
            </tbody>
          </table>
8. Click **Execute**.
    
    If you set up the Integration Procedure correctly, an email titled `[RD] Invocable Test [sent via RD-PRD mail server]` arrives in your Inbox.