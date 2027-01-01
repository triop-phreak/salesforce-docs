---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d07017b18f0e87ff080121d56f10dd080b2b4d7b9c4fdcd022f4fe528436b61b
title: Deactivate a CRM Analytics Template Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/deactivate_template_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.deactivate_template_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e2a4c3fac3ba9f55e9f74d145d78085256a37732fda70a611017c5695bdbc00
description: You can deactivate and delete a CRM Analytics template configuration that you no longer need.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Deactivate a CRM Analytics Template Configuration

You can deactivate and delete a CRM Analytics template configuration that you no longer need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3469e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3469e54 ">To activate a CRM Analytics template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3469e54 ">Scoring Framework Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. To deactivate a template configuration, click ![Quick actions menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/quick_action_menu.png) on the template configuration’s card, and select **Deactivate**.
    
    Deactivating the template configuration deletes the AI Accelerator use case and CRM Analytics app. The deactivation takes some time to complete.
3. If the deactivation fails, you can retry deactivating it by clicking **Retry** on the template configuration’s card.
4. After the template configuration is deactivated, to delete it, click ![Quick actions menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/quick_action_menu.png) on the template configuration’s card, and select **Delete**.
    
    You can delete a draft or inactive template configuration or a template configuration that failed to activate or deactivate.