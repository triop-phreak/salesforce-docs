---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 077f9d2262b5220aab25e3f990d8b3c3100bd6a735ce095695748f07304aea8c
title: Configure an Utterance Action on a Visit Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_example_utterance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_example_utterance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec91544f8d2834a7c400e82fa896613c2c0bf506e9a6c814033cedbff95b2c69
description: Configure a Custom Action that sends a predefined prompt to Agentforce from the Visit record page to generate a pre-visit summary.
products:
  - Life Sciences
release: "264"
---
# Configure an Utterance Action on a Visit Record Page

Configure a Custom Action that sends a predefined prompt to Agentforce from the Visit record page to generate a pre-visit summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71616e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71616e66 ">To configure Custom Actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71616e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, open **Object Manager**, select **Visit**, click **Buttons, Links, and Actions**, and click **New Action**.
2. Enter values in these fields.
    
     
    | Field | Value |
    | --- | --- |
    | Object Name | Visit |
    | Action Type | Lightning Web Component |
    | Lightning Web Component | helloWorld |
    | Label | Pre Visit Summary |
    | Name | Pre\_Visit\_Summary |
3. From the Admin Console, select **Quick and Custom Action Administration**, click **Custom Actions**, and click **New**.
4. Enter values in these fields.
    
     
    | Field | Value |
    | --- | --- |
    | Label | Pre Visit Summary |
    | Name | Pre\_Visit\_Summary |
    | Entity Type | SObject |
    | Action Type | Utterance |
    | Target Type | Internal |
    | Action Target | Generate a pre-visit summary for this record. |
    | Quick Action | Pre\_Visit\_Summary |
    | Entity Name | Visit |
5. Add the action to the Visit record page.
    - If Dynamic Actions is off, open the page layout and drag **Pre Visit Summary** into the **Salesforce Mobile and Lightning Experience Actions** section.
    - If Dynamic Actions is on, open the Lightning record page, select the **Highlight Panel**, and add **Pre Visit Summary** to the action list.