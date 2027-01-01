---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8300b199cc6586b4520a852e7a9e877972e7409f79d468befe51c51533ea9e49
title: Mandatory Permissions for Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_permissions_mandatory.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_permissions_mandatory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 376bfddb69bc057a8e4b94b75dd603faad701668f33c2325d9e3ab71f3702d21
description: Review the mandatory permissions that are required to access and use Service Assistant for all supported objects and plan types. In addition, permissions for knowledge grounding and agent actions are included here since these features are supported across all objects and plan types.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Mandatory Permissions for Service Assistant

Review the mandatory permissions that are required to access and use Service Assistant for all supported objects and plan types. In addition, permissions for knowledge grounding and agent actions are included here since these features are supported across all objects and plan types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- [Mandatory Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_mandatory.htm&release=264.0.0&type=5)
- [Knowledge Grounding Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_mandatory.htm&release=264.0.0&type=5)
- [Agent Action Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_mandatory.htm&release=264.0.0&type=5)

## Mandatory Permissions

This table lists the minimum required permissions for Service Assistant. These permissions enable Salesforce admins to set up Service Assistant and grant service reps access to draft service plans on the Case and Messaging Session record pages. All listed personas require a user role. See [Create a User Role](https://help.salesforce.com/s/articleView?id=platform.admin_roles.htm&language=en_US&type=5) and [Assign Users to Role](https://help.salesforce.com/s/articleView?id=platform.assigning_users_to_roles.htm&language=en_US&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.391304347826086%">
          <col style="width:34.78260869565217%">
          <col style="width:13.043478260869563%">
          <col style="width:34.78260869565217%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89682e99">Persona</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89682e102">Responsibility</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89682e105">User License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89682e108">Required Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e99 ">Service Assistant Admin</td>

            <td data-label="Responsibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e102 ">
              <p>Sets up and manages Service Assistant.</p>
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=service.sp_setup_basics.htm&amp;language=en_US&amp;type=5" target="_blank">Complete General Setup</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=service.sp_setup_case.htm&amp;language=en_US&amp;type=5" target="_blank">Set Up Service Assistant for Case</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=service.sp_setup_msg.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Service Assistant for Messaging</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=service.sp_setup_vc.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Service Assistant for Voice</a></li>

              </ul>
            </td>

            <td data-label="User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e105 ">Salesforce</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e108 ">
              <ul>
                <li>Service Planner Builder permission set</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e99 ">Service Rep</td>

            <td data-label="Responsibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e102 ">
              <p>Uses Service Assistant on the case or messaging session record page.</p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=service.sp_component_usage.htm&amp;language=en_US&amp;type=5" target="_blank">Work with Service Assistant</a>.</p>
            </td>

            <td data-label="User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e105 ">Salesforce</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e108 ">
              <ul>
                <li>Service Planner User permission set</li>

                <li>Access Agentforce Default Agent permission set</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e99 ">Service Manager</td>

            <td data-label="Responsibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e102 ">
              <p>Gathers and evaluates service plan performance metrics with Service Insights.</p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=service.sp_performance.htm&amp;language=en_US&amp;type=5" target="_blank">Monitor Service Assistant</a>.</p>
            </td>

            <td data-label="User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e105 ">Salesforce</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e108 ">
              <ul>
                <li>Agentforce Default Admin</li>

                <li>Service Planner User</li>

                <li>Data Cloud admin</li>

                <li>Data Cloud Marketing admin</li>

                <li>Data Cloud Salesforce Connector*</li>

                <li>Prompt Template Manager</li>

                <li>Prompt Template User</li>

                <li>Tableau Next Included App Manager permission set</li>

              </ul>
              <p style="margin-bottom:0;">*Requires the Draft Service Plans with Generative AI system permission enabled for the
                permission set.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e99 ">ServicePlanner User</td>

            <td data-label="Responsibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e102 ">
              <p>A ServicePlanner User is created for Service Assistant when you create the agent in the
                Agentforce Builder. </p>
              <p>The agent user is automatically assigned the listed user license and first two standard
                permission sets. Agentforce_Service_Assistant Permissions is a permission set provided by
                Agentforce. Don't remove it.</p>
              <p style="margin-bottom:0;">You must manually assign the Data 360 User permission set.</p>
            </td>

            <td data-label="User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e105 ">Einstein Agent</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e108 ">
              <ul>
                <li>Service Planner Agent User</li>

                <li>Agentforce_Service_Assistant Permissions</li>

                <li>Data 360 User permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Knowledge Grounding Permissions

Reference Guide: [Grounding with Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&language=en_US&type=5) | Setup Steps: [Set Up Knowledge Grounding](https://help.salesforce.com/s/articleView?id=service.sp_ka_setup.htm&language=en_US&type=5)

Knowledge grounding augments your subagents and instructions to create plan steps directly from your knowledge articles. All articles used to create service plans are cited both in the plan steps and in the Sources section of the component. Custom permission sets are required for knowledge grounding.

The ServicePlanner User requires a custom permission set to grant the agent access to your knowledge base so it can add the content to service plans. Service reps require a custom permission set to access and view articles cited in the plan steps.

When you don't provide service reps the custom permission set, your knowledge articles are still used to create a service plan. However, the articles aren't cited in the service plan.

Service Assistant supports all Agentforce Data Library types. Our setup guidance covers the Knowledge data type, which is the standard type. Setup and usage for other data types follow the [general Agentforce guidance](https://help.salesforce.com/s/articleView?id=ai.data_library_choose_data_source.htm&type=5&language=en_US). For details on custom retrievers, see [Retrieve Data](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.529411764705884%">
          <col style="width:17.647058823529413%">
          <col style="width:58.82352941176471%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89682e335">Persona</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89682e338">User License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89682e341">Required Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e335 ">Service Assistant Admin</td>

            <td data-label="User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e338 ">Salesforce</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e341 ">
              <ul>
                <li>Knowledge User is enabled on your user record</li>

                <li>Data Cloud Architect permission set*</li>

              </ul>
              <p style="margin-bottom:0;">*Requires your default data space enabled on the permission set. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_associate_perm_sets.htm&amp;language=en_US&amp;type=5" target="_blank">Associate a Permission Set with a Data Space</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e335 ">Service Rep</td>

            <td data-label="User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e338 ">Salesforce</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e341 ">
              <p>Recommended custom permission set name: <strong>Service Rep Knowledge Access</strong></p>
              <p>Permissions to include:</p>
              <ul>
                <li>Knowledge object permissions: Read, View All Records, View All Fields</li>

                <li>App permission: Allow View Knowledge</li>

              </ul>
              <p style="margin-bottom:0;">The custom permission set lets reps view knowledge content included in drafted service
                plans.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e335 ">ServicePlanner User</td>

            <td data-label="User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e338 ">Einstein Agent</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e341 ">
              <p>Recommended custom permission set name: <strong>Agent Knowledge Access</strong></p>
              <p>Permissions to include:</p>
              <ul>
                <li>App permission: Allow View Knowledge</li>

                <li>Knowledge object permissions: Read, View All Records, View All Fields. Grant access to
                  any custom Knowledge record types.</li>

                <li>Data Category Visibility: Grant access to the data categories that are assigned to your
                  knowledge articles.</li>

              </ul>
              <p style="margin-bottom:0;">The custom permission set grants Service Assistant access to your knowledge content so it
                can add the content to service plans.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Agent Action Permissions

Reference Guide: [Grounding with Agent Actions](https://help.salesforce.com/s/articleView?id=service.sp_actions.htm&language=en_US&type=5)

To automate the completion of plan steps, Service Assistant supports standard and custom Agentforce actions. Standard actions are generally accessible to all Agentforce agents. Always confirm specific permission requirements in the [Standard Agent Action Reference](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&language=en_US&type=5).

Custom action permissions are governed by the referenced Salesforce functionality. For any custom action, make sure the ServicePlanner User has the required permissions. All actions execute under the ServicePlanner User's permissions. For example, a flow custom action respects the flow's permissions, field-level security, and sharing settings. The ServicePlanner User needs Run Flows permission to execute it.

This table outlines the general permissions required for custom actions based on the functionality used. The required permissions apply to both the ServicePlanner User and your service reps. In addtion keep these points in mind.

- **Apex class access**. Explicitly grant the ServicePlanner User access to each Apex class the action calls. Without it, the action fails and you see a generic error message.
- **Apex sharing mode**. Use actions that query customer data without sharing in the Apex class. If the class uses sharing, the query can return zero results with no error message.
- **Object permissions**. Grant Read access on any object the action queries. If the action also creates or updates records, add Create and Edit access.
- **Field-level security**. Object-level Read access isn't enough. Each field the action reads needs explicit Read access granted on the permission set. Without it, blank values are returnd.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_important.png)

Important All actions executed automatically by the ServicePlanner User are unmetered. If an action requires manal confirmation or input from a service rep, they must have the [Unmetered User Based AI permission set license](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89682e504">Action Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89682e507">Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e504 ">Prompt template actions</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e507 ">Permission Set: Prompt Template User</td>

          </tr>
          <tr class="">
            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e504 ">Flow actions</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e507 ">
              <p>App Permission: Run Flows</p>
              <p>OR</p>
              <p>Grant access to individual flows</p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=platform.flow_distribute_security.htm&amp;language=en_US&amp;type=5" target="_blank">Limit User Access to Execute Flows</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e504 ">Apex class actions</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e507 ">
              <p style="margin-bottom:0;">Apex Class Access: Select the Apex classes that the agent uses. See <a href="https://help.salesforce.com/s/articleView?id=platform.code_package_security.htm&amp;language=en_US&amp;type=5" target="_blank">How Does Apex Class Security Work?</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e504 ">Object used in the actions</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d89682e507 ">The ServicePlanner User and Service Rep must also have access to the objects
              referenced by the Agentforce Actions. The required level of access, such as Read or Edit,
              should correspond to the action's intended function. For example, Edit permissions are
              necessary for actions that update records or fields. Read permissions are for actions that
              verify data without modifying it.</td>

          </tr>
        </tbody>
      </table>