---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83ca20007cebd5a39d243e147c30640637be56cf02831cb4bd9fb1251893602a
title: Create an Apex Class CDSUtil
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_stage_management_apex_cdsutil.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_apex_cdsutil.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6b3ca4da1fce57b9e10e23154ff7437a5973aa8078b3220fb03823d5dd159fa
description: Add a step that runs an Apex class when the stage transitions from Intake to Submitted by running a Flow. The business logic run after a stage transition is built into the Apex class, and a Salesforce Flow calls the Apex class.
products:
  - Financial Services
release: "264"
---
# Create an Apex Class CDSUtil

Add a step that runs an Apex class when the stage transitions from Intake to Submitted by running a Flow. The business logic run after a stage transition is built into the Apex class, and a Salesforce Flow calls the Apex class.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d148257e69">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148257e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148257e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148257e69 ">To configure Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148257e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148257e69 ">To run Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148257e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148257e69 ">To configure Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148257e69 ">Configure Compliant Data Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148257e69 ">To run Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148257e69 ">Use Compliant Data Sharing</td>

          </tr>
        </tbody>
      </table>

Here are the main business values for using the Apex class:

- When the stage field on the Application Form Product record is updated, the Apex updates the value of the stage field on the related Application Form record. The field value is determined by the decision matrix where the lists of inputs and outputs for the Application Form Product and Application Form stages are matched. The Apex finds the value of the Stage Field on the Application Form Product, looks up the decision matrix, and transitions the stage field on the Application Form to the value in the decision matrix.

- When the stage field on the Application Form Product record is updated, the Apex updates the value of the Applicant Visible Status field as well. The field value is determined by a decision matrix list of inputs and outputs for the Applicant Visible Status field. The Apex finds the stage field value on the Application Form Product, and uses the decision matrix to transition the Applicant Visible Status field on the Application Form Product.

- When the stage field on the Application Form Product record is updated, the Apex creates Participant records on the Application Form Product, associated Application Form, and associated Party Profile records to manage the visibility for different users. For example, when the Application Form Product stage is In Review, underwriters have read and write access to the related records. But when the stage is Intake, underwriters don’t have access. The value of the Participant Role is determined by the decision matrix list of inputs and the outputs for each Application Form Product, Application Form, and Party Profile access are defined by user and stage transition.

1. Create an apex file.
    1. In Setup, in the Quick Find box, enter Apex Classes, and then select **Apex Classes**.
    2. Click **New**.
    3. Enter the Apex Class.
        
        ```
        public with sharing class AutoLoanCDSUtil {
        
            private static final String DM_APP_FORM_PRODUCT_STAGE_FIELD_NAME = 'ApplicationFormProductStage';
            private static final String DM_APP_FORM_STAGE_FIELD_NAME = 'ApplicationFormStage';
            private static final String DM_APPLICANT_STATUS_FIELD_NAME = 'ApplicantVisibleStatus';
        
            private static final String DM_AFP_STAGE_TO_AF_STAGE = 'AFPStage_To_AFStage';
            private static final String DM_AFP_STAGE_TO_APPLICANT_STATUS = 'AFPStage_To_ApplicantVisibleStatus';
        
            private static final String DM_AUTO_LOAN_CDS = 'AutoLoan_CDS_Config';
            private static final String DM_UW_ACCESS_FIELD_NAME = 'Underwriter_Access';
            private static final String DM_APPLICANT_AGENT_ACCESS_FIELD_NAME = 'Applicant_Agent_Access';
        
            private static final String APPLICATION_FORM = 'ApplicationForm';
            private static final String APPLICATION_FORM_PRODUCT = 'ApplicationFormProduct';
            private static final String PARTY_PROFILE = 'PartyProfile';
        
            private static final String UNDERWRITER_PARTICIPANT_GROUP_NAME = 'Underwriter_Group';
            private static final String AGENT_PARTICIPANT_GROUP_NAME = 'Agent_Group';
            private static final String CDS_PERMISSION_SET_NAME = 'FSCCDSUser';
                
            static {
                CDSCacheHelper.loadCDSData();
            }
        
            @InvocableMethod(label = 'Digital Lending CDS'
                description = 'Creates the CDS records on ApplicationForm/ApplicationFormProduct/PartyProfile based on the configuration.')
            public static List <Result> execute(List <ID> ids) {
                List <Result> results = new List <Result> ();
                Result result = new Result();
                try {
        
                    Id applicationFormProductId = ids.get(0);
        
                    ApplicationFormProduct appFormProduct = [SELECT Id, Stage, ApplicantVisibleStatus, ApplicationFormId FROM ApplicationFormProduct WHERE Id =: applicationFormProductId];
        
                    updateApplicantVisibleStatus(appFormProduct);
                    updateApplicationFormStage(appFormProduct);
        
                    Invocable.Action.Result cdsDmResult = invokeDecisionMatrix(DM_AUTO_LOAN_CDS, appFormProduct.Stage);
                    String applicantAgentRole = getOutputVal(cdsDmResult, DM_APPLICANT_AGENT_ACCESS_FIELD_NAME);
                    String underwriterRole = getOutputVal(cdsDmResult, DM_UW_ACCESS_FIELD_NAME);
        
                    String[] applicantAgentRoles = applicantAgentRole.split(',');
                    String[] underwriterRoles = underwriterRole.split(',');
        
                    Set <Id> partyProfileIds = new Set < Id > ();
        
                    List <Applicant> applicants = [SELECT Id, Email, ApplicationFormId, PartyProfileId FROM Applicant WHERE ApplicationFormId =: appFormProduct.ApplicationFormId];
        
                    for (Applicant applicant: applicants) {
                        if (applicant.PartyProfileId != null) {
                            partyProfileIds.add(applicant.PartyProfileId);
                        }
                        // If no users where email matches applicant email, continue
                        List<User> users = [SELECT Id FROM USER WHERE Email =: applicant.Email];
                        if (users.size() == 0) {
                            continue;
                        }
                        User user = users.get(0);
        
                        // If user does not have CDS permission, continue
                        List<PermissionSetAssignment> permissionSetAssignments = [SELECT AssigneeId, PermissionSet.Name FROM PermissionSetAssignment 
                                                                                   WHERE AssigneeId =: user.Id AND PermissionSet.Name =: CDS_PERMISSION_SET_NAME ];
                        if (permissionSetAssignments.size() == 0) {
                            continue;
                        }
        
                        for (String cdsRole: applicantAgentRoles) {
                            if (cdsRole.startsWith(APPLICATION_FORM_PRODUCT)) {
                                handleApplicationFormProductParticipants(user.Id, appFormProduct, cdsRole);
                            } else if (cdsRole.startsWith(APPLICATION_FORM)) {
                                handleApplicationFormParticipants(user.Id, appFormProduct, cdsRole);
                            } else if (cdsRole.startsWith(PARTY_PROFILE)) {
                                handlePartyProfileParticipants(user.Id, applicant.PartyProfileId, cdsRole);
                            }
                        }
                    }
                    // Updating / Creating Participant Records for Underwrite groups 
                    handleCDSUpdatesForGroups(UNDERWRITER_PARTICIPANT_GROUP_NAME, underwriterRoles, partyProfileIds, appFormProduct);
        
                    // Updating / Creating Participant Records for Agent groups 
                    handleCDSUpdatesForGroups(AGENT_PARTICIPANT_GROUP_NAME, applicantAgentRoles, partyProfileIds, appFormProduct);
                    result.isSuccess = true;
                    result.message = 'Stage configuration executed successfully.';
        
                } catch (Exception ex) {
                    result.isSuccess = false;
                    result.message = ex.getMessage();
                    System.debug(ex);
                }
        
                results.add(result);
                return results;
            }
        
            public static void handleCDSUpdatesForGroups(String groupName, String[] roles, Set < Id > partyProfileIds, ApplicationFormProduct appFormProduct) {
                String groupId = CDSCacheHelper.PARTICIPANT_GROUP_NAME_TO_ID.get(groupName);
                for (String cdsRole: roles) {
                    if (cdsRole.startsWith(APPLICATION_FORM_PRODUCT)) {
                        handleApplicationFormProductParticipants(groupId, appFormProduct, cdsRole);
                    } else if (cdsRole.startsWith(APPLICATION_FORM)) {
                        handleApplicationFormParticipants(groupId, appFormProduct, cdsRole);
                    } else if (cdsRole.startsWith(PARTY_PROFILE)) {
                        for (Id partyProfileId: partyProfileIds) {
                            handlePartyProfileParticipants(groupId, partyProfileId, cdsRole);
                        }
                    }
                }
            }
        
            public static void updateApplicantVisibleStatus(ApplicationFormProduct appFormProduct) {
                Invocable.Action.Result result = invokeDecisionMatrix(DM_AFP_STAGE_TO_APPLICANT_STATUS, appFormProduct.Stage);
                String applicantVisibleStatus = getOutputVal(result, DM_APPLICANT_STATUS_FIELD_NAME);
                appFormProduct.ApplicantVisibleStatus = applicantVisibleStatus;
                upsert appFormProduct;
            }
        
            public static void updateApplicationFormStage(ApplicationFormProduct appFormProduct) {
                Invocable.Action.Result result = invokeDecisionMatrix(DM_AFP_STAGE_TO_AF_STAGE, appFormProduct.Stage);
                String applicationFormStage = getOutputVal(result, DM_APP_FORM_STAGE_FIELD_NAME);
                
                ApplicationForm applicationForm = new ApplicationForm();
                applicationForm.Id = appFormProduct.ApplicationFormId;
                applicationForm.Stage = applicationFormStage;
                upsert applicationForm;
            }
        
            public static void handleApplicationFormParticipants(Id userOrGroupId, ApplicationFormProduct appFormProduct, String roleName) {
                List<ApplicationFormParticipant> appFormParticipants = [SELECT Id, ParticipantRoleId FROM ApplicationFormParticipant WHERE ParticipantId =: userOrGroupId AND ApplicationFormId=:appFormProduct.ApplicationFormId];
                String roleId = CDSCacheHelper.PARTICIPANT_ROLE_NAME_TO_ID.get(roleName);
                if (appFormParticipants.size() == 0) {
                    ApplicationFormParticipant participant = new ApplicationFormParticipant(ApplicationFormId = appFormProduct.ApplicationFormId,
                                                                                            IsActive = true,
                                                                                            ParticipantRoleId = roleId,
                                                                                            ParticipantId=userOrGroupId);
                    insert participant;
                } else {
                    ApplicationFormParticipant participant = appFormParticipants.get(0);
                    participant.IsActive = true;
                    participant.ParticipantRoleId = roleId;
                    upsert participant;
                }
            }
        
            public static void handleApplicationFormProductParticipants(Id userOrGroupId, ApplicationFormProduct appFormProduct, String roleName) {
                List<AppFormProductParticipant> participants = [SELECT Id, ParticipantRoleId FROM AppFormProductParticipant WHERE ParticipantId =: userOrGroupId AND ApplicationFormProductId=:appFormProduct.Id];
                String roleId = CDSCacheHelper.PARTICIPANT_ROLE_NAME_TO_ID.get(roleName);
                if (participants.size() == 0) {
                    AppFormProductParticipant participant = new AppFormProductParticipant(ApplicationFormProductId = appFormProduct.Id,
                                                                                          IsActive = true,
                                                                                          ParticipantRoleId = roleId,
                                                                                          ParticipantId=userOrGroupId);
                    insert participant;
                } else {
                    AppFormProductParticipant participant = participants.get(0);
                    participant.IsActive = true;
                    participant.ParticipantRoleId = roleId;
                    upsert participant;
                }
            }
        
            public static void handlePartyProfileParticipants(Id userOrGroupId, String partyProfileId, String roleName) {
                List<PartyProfileParticipant> participants = [SELECT Id, ParticipantRoleId FROM PartyProfileParticipant WHERE ParticipantId =: userOrGroupId AND PartyProfileId=:partyProfileId];
                String roleId = CDSCacheHelper.PARTICIPANT_ROLE_NAME_TO_ID.get(roleName);
                if (participants.size() == 0) {
                    PartyProfileParticipant participant = new PartyProfileParticipant(PartyProfileId = partyProfileId,
                                                                                      IsActive = true,
                                                                                      ParticipantRoleId = roleId,
                                                                                      ParticipantId=userOrGroupId);
                    insert participant;
                } else {
                    PartyProfileParticipant participant = participants.get(0);
                    participant.IsActive = true;
                    participant.ParticipantRoleId = roleId;
                    upsert participant;
                }
            }
        
        
            public static Invocable.Action.Result invokeDecisionMatrix(String decisionMatrixName, String appFormProductStageVal) {
                // Create an Invocable.Action
                Invocable.Action action = Invocable.Action.createCustomAction('runDecisionMatrix', decisionMatrixName);
                action.setInvocationParameter(DM_APP_FORM_PRODUCT_STAGE_FIELD_NAME, appFormProductStageVal);
                List < Invocable.Action.Result > results = action.invoke();
                return results.get(0);
            }
        
            public static String getOutputVal(Invocable.Action.Result result, String outputFieldName) {
                return (String) result.getOutputParameters().get(outputFieldName);
            }
        
        
            public class Result {
                @InvocableVariable(label = 'Message'
                                   description = 'Resulted output of the action.'
                                   required = true)
                public String message;
                
                @InvocableVariable(label = 'Status'
                                   description = 'Resulted status of the action.'
                                   required = true)
                public boolean isSuccess;
            }
        }
        ```
    4. Save your changes.
2. If necessary, update the APEX class if you created a unique username and API name when you created the permission sets for Compliant Data Sharing for Digital Lending.
    1. In the APEX class, find the line:
        
        ```
        private static final String CDS_PERMISSION_SET_NAME = 'FSCCDSUser';
        ```
    2. Replace FSCCDSUser with the API name that you created when you created the permission sets for Compliant Data Sharing for Digital Lending.