---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92fb9b6ecccb8c63b7cc3aaaef4c8a48089a61e7c112d27cd73475d71fe0ec9f
title: Turn On Automatic Plan Start for Case (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_dp_start_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_dp_start_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 904ff659b7014aed84795cf0ae63aa9006fb363bb620d5d72befafd603ccb07e
description: Skip the plan summary and show the first step of a dynamic plan right away, so service reps can start resolving the customer's issue faster.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Turn On Automatic Plan Start for Case (Optional)

Skip the plan summary and show the first step of a dynamic plan right away, so service reps can start resolving the customer's issue faster.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a name="sp_dp_start_case__image_dp_start_case_check"></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_dp_start_case__image_dp_start_case_check" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:</td><td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case with dynamic plans.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a name="sp_dp_start_case__image_dp_start_case_cross"></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_dp_start_case__image_dp_start_case_cross" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/crossmark.png" alt="X icon"></span> This article doesn't apply to:</td><td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case with guidance plans.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57482e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57482e86 ">To turn on Skip the Plan Summary &amp; Start Plans Automatically:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57482e86 ">Service Planner Builder permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note If you haven't set up Service Assistant for Case yet, see [Complete General Setup for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_setup_basics.htm&release=264.0.0&type=5 "Complete the general setup that's required for Service Assistant for Case, Messaging, and Voice.") and [Set Up Service Assistant for Case](https://help.salesforce.com/s/articleView?id=service.sp_setup_case.htm&release=264.0.0&type=5 "Complete the required setup steps for Service Assistant for Case."). For an overview of plan start behavior across channels, see [Customize Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_dp_customize.htm&release=264.0.0&type=5 "Customize when dynamic plans start and how they update when there's new information for the record.").

By default, service reps see a plan summary for the case and click **Start Plan** to show the first step of the dynamic plan. When you turn on **Skip the Plan Summary & Start Plans Automatically**, Service Assistant skips the plan summary and shows the first step right away. Service reps don't see a plan summary or a **Start Plan** button.

1. From Setup, in the Quick Find box, enter **Service Assistant**, and then select **Service Assistant Setup**.
2. Click the **Case** tab.
3. In the Dynamic Plans section, confirm that **Dynamic Plans** is turned on.
4. Turn on **Skip the Plan Summary & Start Plans Automatically**.
    
    ![Skip the Plan Summary & Start Plans Automatically setting turned on in the Case tab of the Service Assistant Setup page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_case_auto_start_enable.png)

To confirm the setting works, open a new eligible case record. You see "Service Assistant is working on it…" which means the eligibility criteria are met and the service plan is generating. Then the first step of the plan shows automatically. There's no plan summary or **Start Plan** button.

![Example of Skip the Plan Summary & Start Plans Automatically for a service plan generated on a case record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_dp_start_case_ex.png)