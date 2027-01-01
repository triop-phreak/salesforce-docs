---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bbd5e164968c24768da7ee3f57dd73ce033ff399fa2cc800595fa76123b9541
title: Customize When to Run a Summarization Batch Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_summarization_schedule_batch_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_schedule_batch_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68ac22e80e25d133257237b954c129e7831a12d866f8049e4d6eb07051104a2e
description: Choose when and how often to perform summarizations by customizing the Run Account Summarization Batch Job flow.
products:
  - Life Sciences
release: "264"
---
# Customize When to Run a Summarization Batch Job

Choose when and how often to perform summarizations by customizing the Run Account Summarization Batch Job flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d181766e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181766e60 ">To use Account Summarization:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181766e60 ">
              <p>Life Science Commercial Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access Life Sciences
                Customer Engagement Agentforce</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181766e60 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181766e60 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Run Account Summarization Batch Job is a template flow. Regardless of whether you use the default configuration or customize the flow, you must first save it as a new flow.

1. From Setup, in the Quick Find box, enter and select **Flows**.
2. Select the new flow you saved the template Run Account Summarization Batch Job flow as.
3. In Flow Builder, select the first element.
4. Enter the date and time to start the flow and the frequency.
5. Click ![Plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/plus_icon_flow_builder.png) and select **Action**.
6. Select the batch job that you want to associate with the action.
7. For userType, select **All Users**.
8. Enter the territory ID used in the original action element.
9. Delete the default action element.
10. Save your changes.