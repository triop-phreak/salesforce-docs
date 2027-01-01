---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54c6723f6c7dfd1143ef0f31c8dd56d341c6143fd40e8073e0f618a2b62142b8
title: Service Plan Eligibility Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_eligibility_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_eligibility_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd216282d68d76dda2b33d584e472d09fcac2449ef8a71a1d6511b190520c18a
description: Eligibility criteria determine which cases, messaging sessions, and voice calls get a service plan. Set the criteria in an autolaunched flow, and learn what service reps see when a record is or isn't eligible.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Service Plan Eligibility Criteria

Eligibility criteria determine which cases, messaging sessions, and voice calls get a service plan. Set the criteria in an autolaunched flow, and learn what service reps see when a record is or isn't eligible.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <a name="sp_eligibility_reference__image_scz_pgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_eligibility_reference__image_scz_pgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case, Messaging, and Voice.</td>

        </tr>
      </tbody>
    </table>

## About Eligibility Criteria

A service plan is created only when a case, messaging session, or voice call meets defined eligibility criteria, a set of requirements that determine whether a record is eligible for a service plan. Eligibility criteria give you control over which records get a service plan.

Setting eligibility criteria is mandatory and is included as a setup step for each object. You set eligibility criteria within an autolaunched flow, and we provide flow templates for each object on the Flows Setup page to help you get started. Each template contains the same elements, resources, and routing. To customize the criteria to your business requirements, modify the default configuration of the Decision element.

  
| Object | Template Name | Default Configuration |
| --- | --- | --- |
| Case | Check Service Plan Eligibility | Contains a default Decision element with a condition that the Priority field is set to High. |
| Messaging | Check Service Plan Eligibility for MessagingSession | Contains a Decision element with a condition that the session isn't set to Ended and isn't inactive. |
| Voice | Check Service Plan Eligibility for VoiceCall | Contains a Decision element with a condition that the voice call isn't set to Ended and isn't inactive. |

You can also use your own autolaunched flow as long as it has one string input and one boolean output. After you configure your flow, you must assign the flow to Service Assistant from the Setup page for each object. Setup guidance is provided in the general setup steps for each object. See [Set Up Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_start_setup.htm&type=5&language=en_US).

![Example: Service Assistant eligibility criteria setup page configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_eligibility_setup_case.png)

For example, in the Decision element of the case flow template, you can set condition requirements to have service plans available only for cases that originate from email or are assigned to a particular queue.

![Example: Service Planner eligibility criteria decision element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_flow_decision_config.png)

## Eligibility Flow Permissions

For guidance plans or dynamic plans for Case, the eligibility flow always runs using the ServicePlanner User's Run Flows app permission after the record is opened.

For messaging and voice, the eligibility flow doesn't run with the ServicePlanner User's permissions. Service reps require direct access to the flow so that it executes when the Messaging Session or Voice Call record page opens. This access is in addition to the Service Planner User permission set.

We recommend granting service reps access through a custom permission set by:

- [Restricting the flow's default general access](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_security.htm&type=5&language=en_US).
- Creating a custom permission set that has your eligibility flow enabled.
- Assigning the permission set to both the admin and service reps.

Alternatively, restrict the flow's default general access and then assign the flow to the Standard User profile if that aligns with your company's security standards. We don't recommend granting service reps Run Flows permission unless it aligns with your company's security standards.

## Eligibility Flow Execution

Each eligibility flow runs automatically when the record is first opened. If the record is eligible, service reps see one of these status indicators based on the object.

For case, service reps see “Service Assistant is working on it…”, which means that the record passed the eligibility check and Service Assistant is generating a service plan.

![The Service Assistant component showing the “Service Assistant is working on it…” status indicator.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_status_indicator_case_dp.png)

For messaging and voice, service reps first see “Service Assistant is listening…”, which means that Service Assistant is listening to the chat or call transcript for enough context to identify the customer’s issue. Identifying the issue can take several messages. After the issue is identified, service reps see “Service Assistant is working on it…”, which means that the eligibility check passed and Service Assistant is generating a service plan.

![The Service Assistant component showing the “Service Assistant is listening…” status indicator.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_msg_vc_comp_listen.png)

## Eligibility Flow Errors

When records don’t meet your eligibility criteria or there’s a processing error, Service Assistant doesn’t process the record. Each eligibility flow template contains a text template with a default error message that you can customize. The default error messages provided in the templates and any custom messages are shown only in English.

 
| Flow Template | Error Message Provided in the Flow Text Template |
| --- | --- |
| Case | To create service plans, try a different case or ask your Salesforce admin to update the eligibility criteria. |
| Messaging | To create service plans, try a different messaging session or ask your Salesforce admin to update the eligibility criteria. |
| Voice | To create service plans, try a different voice call or ask your Salesforce admin to update the eligibility criteria. |

For all three objects, service reps see the error message in the component, and the plan doesn’t start. For messaging sessions and voice calls, the “Service Assistant is listening…” status indicator also shows alongside the error message in the component. This behavior tells service reps that Service Assistant is still active and listening to the chat messages and call transcript even when the eligibility criteria isn’t met. Keep in mind that the eligibility failure message is also used when the flow has a general processing error or times out.

If the record is later updated to meet your eligibility criteria, Service Assistant removes the error message. For cases, reps see “Service Assistant is working on it…”. For messaging sessions and voice calls, reps see “Service Assistant is listening…” until Service Assistant identifies the issue. Find more details on the component status indicators in [Status Indicator Behavior for Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp_status.htm&type=5&language=en_US).

Here are examples of the eligibility criteria error messages in the component for each object.

Service Assistant for Case

![The Service Assistant component showing the “Service Assistant is listening…” status indicator.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_ec_case_error.png)

Service Assistant for Messaging

![The Service Assistant component showing the “Service Assistant is listening…” status indicator.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_ec_msg_vc.png)

## Eligibility Criteria Use Cases

How you set eligibility criteria depends on the record types you’re using Service Assistant for. Here are a few example use cases to help you define your own eligibility criteria.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32568e352">I want eligibility criteria for…</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32568e355">So that…</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32568e358">Sample Configuration</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="I want eligibility criteria for…" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e352 ">Email-only cases</td>

            <td data-label="So that…" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e355 ">Service plans are available only for cases that originate from email.</td>

            <td data-label="Sample Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e358 ">
              <ul>
                <li>Flow Element: Decision</li>

                <li>Condition: Case Origin = "Email"</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="I want eligibility criteria for…" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e352 ">High-priority cases</td>

            <td data-label="So that…" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e355 ">Critical issues are handled with more structured support from a service
              plan.</td>

            <td data-label="Sample Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e358 ">
              <ul>
                <li>Flow Element: Decision</li>

                <li>Condition: Case Priority = "High"</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="I want eligibility criteria for…" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e352 ">Specific queues</td>

            <td data-label="So that…" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e355 ">
              <p>Service reps in a Tier 2 support queue or higher receive dedicated assistance for
                working high-value or sensitive cases.</p>
              <p style="margin-bottom:0;">For example, a travel agency can have a dedicated queue for travel disruptions or
                executive clients so that service reps have dedicated support for resolving these
                cases.</p>
            </td>

            <td data-label="Sample Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e358 ">
              <ul>
                <li>Flow Element: Decision</li>

                <li>Condition: Case Queue = {Queue Name}</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="I want eligibility criteria for…" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e352 ">Messaging sessions from a specific channel</td>

            <td data-label="So that…" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e355 ">Service plans are available only for customers reaching out through a specific
              messaging channel, such as WhatsApp or Enhanced Chat.</td>

            <td data-label="Sample Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e358 ">
              <ul>
                <li>Flow Element: Decision</li>

                <li>Condition: Messaging Session Channel = "WhatsApp"</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="I want eligibility criteria for…" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e352 ">Inbound voice calls</td>

            <td data-label="So that…" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e355 ">Service plans are available only for calls that customers make to your contact
              center, so that service reps get dedicated assistance on live customer
              conversations.</td>

            <td data-label="Sample Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e358 ">
              <ul>
                <li>Flow Element: Decision</li>

                <li>Condition: Voice Call Type = "Inbound"</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="I want eligibility criteria for…" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e352 ">Messaging sessions, voice calls, or cases with specific products</td>

            <td data-label="So that…" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e355 ">Service plans are available only for records related to certain products, so
              that service reps have access to the specific information they need for each
              product and can provide accurate, efficient support without searching for
              details.</td>

            <td data-label="Sample Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d32568e358 ">
              <ul>
                <li>Flow Element: Decision</li>

                <li>Condition: Product (custom field) = "Product Name"</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>