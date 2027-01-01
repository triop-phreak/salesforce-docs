---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d9ca0e13c6240b5ec264dd5498989b8fbcb457a67c54a84cae4956ef125052f
title: Managed Package Triggers Based on Moi Utility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_managed_package_MOI_triggers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_managed_package_MOI_triggers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5914780ac7763a3c4c56bb0a982f1014ffa4d48e8d68222df6c0af28729cf895
description: Health Cloud has a set of managed package triggers that depend on the Moi utility's generic method. These triggers check if users have the right access to perform actions on a package object.
products:
  - Health
release: "264"
---
# Managed Package Triggers Based on Moi Utility

Health Cloud has a set of managed package triggers that depend on the Moi utility's generic method. These triggers check if users have the right access to perform actions on a package object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions with Health Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table>

These Moi utility-based triggers that are specific to managed package objects aren’t required or available on the core Salesforce platform. However, the functionality of these triggers is carried over and built-in on the core Salesforce platform as part of object validations for the equivalent standard objects. The validations on these standard platform objects are handled with the help of org permissions, org preferences, user permissions, permission set licenses, and permission sets.

Let’s take a look at the package triggers that are based on Moi utility.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d228738e78">
              <p style="margin-bottom:0;">Package Trigger</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d228738e82">
              <p style="margin-bottom:0;">Purpose</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcCarePlanGoalTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations such as insert, update, delete, and undelete on the CarePlanGoal object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcCarePlanProblemTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations such as insert, update, delete, and undelete on the CarePlanProblem object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcCarePlanTemplateGoalTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations such as insert, update, delete, and undelete on the CarePlanTemplateGoal object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcCarePlanTemplateProblemTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations such as insert, update, delete, and undelete on the CarePlanTemplateProblem object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcCarePlanTemplateTaskTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations such as insert, update, delete, and undelete on the CarePlanTemplateTask object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcCarePlanTemplateTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations such as insert, update, delete, and undelete on the CarePlanTemplate object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcCaseTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the HcCaseTriggerHandler, which is the child class of MoiBaseTriggerHandler.</p>
              <p style="margin-bottom:0;">If the global parameter autoAddPatient ToCareTeam is set to True and the Auto Add Patient to Care Team feature is enabled, then the trigger adds the patient to the care plan's care team.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcEhrCarePlanActivityTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations like insert, update, delete, and undelete on the EhrCarePlanActivity object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcEhrCarePlanConcernTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations like insert, update, delete, and undelete on the EhrCarePlanConcern object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcEhrCarePlanGoalTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations like insert, update, delete, and undelete on the EhrCarePlanGoal object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcEhrCarePlanParticipantTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations like insert, update, delete, and undelete on the EhrCarePlanParticipant object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcEhrCarePlanTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations like insert, update, delete, and undelete on the EhrCarePlan object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcEHRProcedurePerformerTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the HcEHRProcedurePerformerTriggerHandler, which is a child class of MoiBaseTriggerHandler.</p>
              <p style="margin-bottom:0;">Checks whether the existingHealthCloudOrg org preference is enabled. If it's not enabled, an error appears when users perform an insert or update action on the EHRProcedurePerformer object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcEHRProcedureRequestTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the HcEHRProcedureRequestTriggerHandler, which is a child class of MoiBaseTriggerHandler.</p>
              <p style="margin-bottom:0;">Checks whether the existingHealthCloudOrg org preference is enabled. If it's not enabled, an error appears when users perform an insert or update action on the EHRProcedureRequest object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcEHRProcedureTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the HcEHRProcedureTriggerHandler, which is a child class of MoiBaseTriggerHandler.</p>
              <p style="margin-bottom:0;">Checks whether the existingHealthCloudOrg org preference is enabled. If it's not enabled, an error appears when users perform an insert or update action on the EHRProcedure object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcEhrVaccinationProtocolTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations like insert, update, delete, and undelete on the EhrVaccinationProtocol object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcEhrVirtualDeviceChannelTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations like insert, update, delete, and undelete on the EhrVirtualDeviceChannel object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcEhrVirtualDeviceTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations like insert, update, delete, and undelete on the EhrVirtualDevice object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcProgramPatientAffiliationTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations like insert, update, delete, and undelete on the ProgramPatientAffiliation object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcProgramPatientSummaryTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations like insert, update, delete, and undelete on the ProgramPatientSummary object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcProgramTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations like insert, update, delete, and undelete on the Program object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Package Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e78 ">
              <p style="margin-bottom:0;">HcTimelineViewConfigurationTrigger.trigger</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d228738e82 ">
              <p>Invokes the Moi utility's generic method MoiBaseTriggerHandler().handleEvent().</p>
              <p style="margin-bottom:0;">Checks whether the user has the required access to perform operations like insert, update, delete, and undelete on the TimelineViewConfiguration object. This trigger skips license checks because the TimelineViewConfiguration object is a Setup object.</p>
            </td>

          </tr>
        </tbody>
      </table>