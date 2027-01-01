---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e1eb38676f8512e048a24e077f7e47fa7537c621e1a1b25caa135ac072c9aa3
title: Set Up Stage Management for Change Requests in IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_chng_mgmt_setup_stage.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_chng_mgmt_setup_stage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3acff595a8cfabe03b34ce54b364873782869a15fffeb2bb7fb7e5c442e861c9
description: Create stage definitions from change management templates to guide your team through the entire lifecycle of a change request. This process ensures that every change is implemented smoothly and follows a standardized workflow from start to finish.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up Stage Management for Change Requests in IT Services

Create stage definitions from change management templates to guide your team through the entire lifecycle of a change request. This process ensures that every change is implemented smoothly and follows a standardized workflow from start to finish.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71166e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71166e72 ">To use Stage Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71166e72 ">Stage Management Design User and Stage Management User</td>

          </tr>
        </tbody>
      </table>

1. Create stage definition for change request.
    1. From Setup, in the Quick Find box, search for and select **Stage Definition** and then enable **Stage Management**. Also enable **Re-evaluate Rules for Draft Stage Definitions** to re-evaluate rules for records associated with the stage definitions.
    2. Click **New**, select **Use a Template** and then click **Next**.
    3. In the Object field, select **Change Request** and select one of the stage definition type.
    4. Fill in the details, click **Next** and confirm the Stage Mapping.
    5. Save your changes and click **Publish**.
2. Modify stage definitions.
    1. Set up stage transitions. See [Set Up Stage Transitions](https://help.salesforce.com/s/articleView?id=ind.stage_management_set_up_stage_transitions.htm&type=5&language=en_US).
    2. Add step definitions for each stage. [See Add Step Definitions](https://help.salesforce.com/s/articleView?id=ind.stage_management_define_stage_transition_rules.htm&type=5&language=en_US).
    3. Clone stage definitions. See [Clone Stage Definitions](https://help.salesforce.com/s/articleView?id=ind.stage_management_clone_stage_definitions.htm&type=5&language=en_US).
3. Configure flexible stage progressions using stage definition assignments. See [Configure Flexible Stage Progressions using Stage Definition Assignment and Stage Assignment Rule Criteria](https://help.salesforce.com/s/articleView?id=ind.stage_management_definition_asgnment.htm&type=5&language=en_US).