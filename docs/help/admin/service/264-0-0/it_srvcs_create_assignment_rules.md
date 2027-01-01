---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 454fb54040ac0a4fbd415d038ffe557dc16038f0f471e446e11b169a4fabf49b
title: Create Custom Assignment Rules for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_create_assignment_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_create_assignment_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7061fb9b643b618380f863627bb79757100e4b7e6a3dae84aa12434f920b20b
description: Create the assignment rules for incidents, problems, change requests, releases, and service requests. Configure the criteria for assigning the record and make the assignment rule the default rule for the object type for efficient IT service delivery.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Create Custom Assignment Rules for IT Services

Create the assignment rules for incidents, problems, change requests, releases, and service requests. Configure the criteria for assigning the record and make the assignment rule the default rule for the object type for efficient IT service delivery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

Create the queues to assign the record before creating assignment rules. You can either [create queues manually](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&type=5&language=en_US) or [set up omnichannel routing](https://help.salesforce.com/s/articleView?id=service.it_srvcs_omnichannel_setup_parent.htm&release=264.0.0&type=5 "Set Up Omnichannel Routing by using a guided flow or configure the components manually to route IT service records to support reps.") to create associated queues to further route records to support reps.

1. Create the Assignment Rule.
    1. From the Salesforce Go page, go to the Features tab, search for and select Assignment Rules for IT Service.
    2. In the Configure Assignment Rules Using Expression Sets section, click **Go to Business Rule Engine**.
    3. On the IT Services Assignment page, select **New**.
    4. Enter a name for the assignment rule and review the autopopulated API name.
    5. From the **Applies to** list, select the correct context definition. For IT Services, select from:
        
        - IncidentCtxtDef
        - ProblemCtxtDef
        - ReleaseCtxtDef
        - ChangeRequestCtxtDef
        - ServiceRequestCtxtDef
        
        To use custom fields from incident, problem, release, change request, or service request records in assignment rules, clone the corresponding context definition and add the custom fields as nodes. Then select the cloned context definition when you create the assignment rule so that the custom fields are available as variables in the Expression Set Builder. See [Clone a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_clone_context_definitions.htm&type=5&language=en_US).
    6. Save the rule.
2. Configure the logic for the assignment rule.
    1. Open the assignment rule from the IT services console app.
    2. Select the version of the assignment rule you want to modify.
    3. Define the criteria for the assignment rule.
    4. Use elements such as **Assignment Criteria**, **Assign to Queue**, and **Assign to User** to create your rule logic.
    5. Save the assignment rule.
    6. Select **Simulate** to test the output of the assignment rule.
    7. Go to **Assignment Rule Properties** from the sidebar.
    8. Enter the rank for the assignment rule.
    9. Activate the assignment rule.
    10. Save the changes.
3. Set a default assignment rule.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example You want to define an assignment rule that sends critical and high priority incidents to the high priority incident queue, major incidents to the major incident queue, and all other incidents to the incident queue. Here’s how you can define the logic.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note This example assumes you have created queues for High Priority Incidents, Major Incidents, and Incidents.

1. In the Expression Set builder, add an **Assignment Criteria** element.
2. Use the List Filter to define these assignment conditions:
    
    1. From the Filter Condition Requirements dropdown, select **All Conditions are Met (AND)**.
    2. Select the resource type as **Incident\_IsMajorIncident\_\_std**.
    3. Select the operator as **Equals**.
    4. Select the value as **True**.
3. Click **Add Element** and then click **Assign to a Queue**.
4. Select the **Major Incident** queue.
5. Similarly, add these assignment criteria elements below the first one in the specified order:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <tbody>
                  <tr class="">
                    <td class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:middle;"><strong>Assignment Criteria
                        1</strong></td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">Filter Condition Requirements:</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <p>Any Condition Is Met (OR)</p>
                      <p><strong>Condition 1:</strong></p>
                      <ul>
                        <li>Resource: <strong class="uicontrol">Incident_Priority__std</strong></li>

                        <li>Operator: <strong class="uicontrol">Equals</strong></li>

                        <li>Value: <strong class="uicontrol">High</strong></li>

                      </ul>
                      <p><strong>Condition 2:</strong></p>
                      <ul>
                        <li>Resource: <strong class="uicontrol">Incident_Priority__std</strong></li>

                        <li>Operator: <strong class="uicontrol">Equals</strong></li>

                        <li>Value: <strong class="uicontrol">Critical</strong></li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">Assign to a Queue:</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <strong class="uicontrol">High Priority Incident</strong>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:middle;"><strong>Assignment Criteria
                        2</strong></td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">Filter Condition Requirements:</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <p>All Conditions Are Met (AND)</p>
                      <p><strong>Condition:</strong></p>
                      <ul>
                        <li>Resource: <strong class="uicontrol">Incident_IncidentNumber__std</strong></li>

                        <li>Operator: <strong class="uicontrol">Is Not Null</strong></li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">Assign to a Queue:</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <strong class="uicontrol">Incident</strong>
                    </td>

                  </tr>
                </tbody>
              </table>

The assignment rule runs when a new incident is created and evaluates the conditions from top to bottom. In case multiple conditions are true, the first condition is executed.

![Example assignment rule in Expression Set builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/it_service/images/it_srvcs_create_assignment_rules.png)