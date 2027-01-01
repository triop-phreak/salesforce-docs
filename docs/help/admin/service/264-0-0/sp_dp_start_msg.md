---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00b19600f61c1e5af2a6ed511e4ecf41e11750b55e815e11947f064208e740a9
title: Turn on Automatic Plan Start for Messaging (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_dp_start_msg.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_dp_start_msg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8bf53ec5f2f6a2abad4fb5eb6da5858936e66928b5adb7567f5898816cd6583
description: Choose how fast messaging service plans start when the record meets the eligibility criteria.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Turn on Automatic Plan Start for Messaging (Optional)

Choose how fast messaging service plans start when the record meets the eligibility criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a name="sp_dp_start_msg__image_dp_start_msg_check"></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_dp_start_msg__image_dp_start_msg_check" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:</td><td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Messaging.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a name="sp_dp_start_msg__image_dp_start_msg_cross"></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_dp_start_msg__image_dp_start_msg_cross" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/crossmark.png" alt="X icon"></span> This article doesn't apply to:</td><td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case and Voice.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92152e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92152e86 ">To choose a plan speed:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92152e86 ">Service Planner Builder permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note If you haven't set up Service Assistant for Messaging yet, see [Complete General Setup for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_setup_basics.htm&release=264.0.0&type=5 "Complete the general setup that's required for Service Assistant for Case, Messaging, and Voice.") and [Set Up Service Assistant for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_setup_msg.htm&release=264.0.0&type=5 "Complete the required setup steps for Service Assistant for Messaging."). For an overview of plan start behavior across channels, see [Customize Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_dp_customize.htm&release=264.0.0&type=5 "Customize when dynamic plans start and how they update when there's new information for the record.").

The Choose Your Plan Speed section of the Messaging tab controls how fast dynamic plans start for messaging sessions once Service Assistant detecs the customers issue. You can select only one plan speed. When you turn on one, the others turn off.

Standard (default)

When Service Assistant detects the customers issue, reps see a plan summary and then click **Start Plan** to generate the first step. This speed requires reps to wait for the summary plan to generate and then wait for the first step generate once they click draft plan.

Faster

When Service Assistant detects the customers issue, reps see a plan summary, and then the first step generates automatically. Reps don't see the **Start Plan** button. This speed requires service reps to wait for for the service plan summary to geterate, but the first steps shows immeditley after the summary generates.

Fastest

When Service Assistant detects the customers issue, reps see the first step of the service plan. They don't see a plan summary or the **Start Plan** button.

1. From the Service Assistnat Setup Page, go to Customize Expereince by Object section, and then select the **Messaging** tab.
2. Under Dynamic Plans, confirm **Dynamic Plans** is turned on.
3. Under Choose Your Plan Speed, select a plan speed. Standard is set as the default plan speed. Turning on Faster or Fastest disables Standard.
    
    ![Choose Your Plan Speed section showing the Standard, Faster, and Fastest plan speeds, with Fastest selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_msg_auto_start_skip_summary.png)

To confirm your selected plan speed works, start a new messaging session. You see the “Service Assistant is listening...” status indictor. Once Service Assistant has enough context in the chat to identify the issue, service assistant shows “Service Assistant is working on it...” to indicate that it’s generating the service plan. The plan then starts according to your selected plan speed.

When Standard is enabled, the service plan summary and start plan button are shown in the component.

![Choose Your Plan Speed section showing the Standard, Faster, and Fastest plan speeds, with Fastest selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_plan_speed_standard.png)

When faster is enabled, the service plan summary generates in the component immediately followed by the first plan step.

![Choose Your Plan Speed section showing the Standard, Faster, and Fastest plan speeds, with Fastest selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_plan_speed_faster.png)

When Fastest is turned on, only the first step of the service plan shows.

![Choose Your Plan Speed section showing the Standard, Faster, and Fastest plan speeds, with Fastest selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_plan_speed_fastest.png)