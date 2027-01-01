---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c503eb9961fee1b805eaee54fb7c17f5d7bddb38a2963798cb6b9f61236cc37
title: Activate a CRM Analytics Template Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/activate_template_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.activate_template_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37466836dccff4672ace81e42c2d69dbff912c34a272ea9037471b223bfade33
description: Review the details of your CRM Analytics template configuration and activate it to create a CRM Analytics app, an Einstein Discovery model, and recipes. The CRM Analytics app installs preconfigured recipes that generate datasets. The model consumes the datasets to generate predictions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Activate a CRM Analytics Template Configuration

Review the details of your CRM Analytics template configuration and activate it to create a CRM Analytics app, an Einstein Discovery model, and recipes. The CRM Analytics app installs preconfigured recipes that generate datasets. The model consumes the datasets to generate predictions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d850e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d850e54 ">To activate a CRM Analytics template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d850e54 ">Scoring Framework Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. On the template configuration’s card, click ![Quick actions menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/quick_action_menu.png), and select **Edit**.
3. Before activating the template configuration, review the details.
4. Activate the template configuration.
    
    The activation takes some time to complete. After you activate the template configuration, you can see only a summary of the template configuration. You can’t see each setup step’s details.
    
    1. To open the CRM Analytics app created based on the template configuration, click **Open CRM Analytics App** on the template configuration’s card.
    2. To open the AI Accelerator use case, click **Open AI Accelerator Use Case** on the template configuration’s card.
5. If the activation fails, you can retry activating it by clicking **Retry** on the template configuration’s card.
6. If the AI Accelerator use case isn’t created after activation, you can retry creating it from the Setup page of AI Accelerator by clicking **Create AI Accelerator Use Case** on the template configuration’s card.