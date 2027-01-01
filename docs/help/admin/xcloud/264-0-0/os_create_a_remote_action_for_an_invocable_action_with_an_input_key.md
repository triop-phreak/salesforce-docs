---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3c3b762fb21b6a175b7d20478ae654529b6a44b44ec789b71d6da9410aad510
title: Create a Remote Action for an Invocable Action with an Input Key (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_remote_action_for_an_invocable_action_with_an_input_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_remote_action_for_an_invocable_action_with_an_input_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f871fe56118f47e34255ee2cc309b0561d1de6434de65d6e5e6eaa816f04aee
description: For the managed package runtime, an Integration Procedure uses a Remote Action to call the emailSimple Invocable Action, which is present in every Salesforce org. Inputs to the Invocable Action are specified in the Integration Procedure in a Remote Option named InvocableInputKey.
products:
  - Omnistudio
release: "264"
---
# Create a Remote Action for an Invocable Action with an Input Key (Managed Package)

For the managed package runtime, an Integration Procedure uses a Remote Action to call the emailSimple Invocable Action, which is present in every Salesforce org. Inputs to the Invocable Action are specified in the Integration Procedure in a Remote Option named InvocableInputKey.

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d305632e82">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d305632e88">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d305632e82 ">
                  <p style="margin-bottom:0;">Remote Class</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d305632e88 ">
                  <p style="margin-bottom:0;">DefaultInvocableAction</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d305632e82 ">
                  <p style="margin-bottom:0;">Remote Method</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d305632e88 ">
                  <p style="margin-bottom:0;">emailSimple</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d305632e82 ">
                  <p style="margin-bottom:0;">Remote Options, Key</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d305632e88 ">
                  <p style="margin-bottom:0;">InvocableInputKey</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d305632e82 ">
                  <p style="margin-bottom:0;">Remote Options, Value</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d305632e88 ">
                  <p style="margin-bottom:0;">Input</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Drag a Response Action into the Structure panel and check **Return Full Data JSON**.
5. On the Preview tab, click **Edit as JSON**.
6. In the Input Parameters panel, provide input with this structure, substituting your email:
    
    ```
    {
      "Input": {
        "emailAddresses": "jdoe@example.com",
        "emailSubject": "Invocable Test",
        "emailBody": "This is a test."
      }
    }
    ```
7. Click **Execute**.
    
    If you set up the Integration Procedure correctly, an email titled `[RD] Invocable Test [sent via RD-PRD mail server]` arrives in your Inbox.