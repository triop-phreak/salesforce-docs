---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20b773eb1fa980df334e7e105587c9e2a574ef1073a720b7a1ba4c23f89fd762
title: ApprovalProcess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-approvalprocess.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-approvalprocess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c327151d17d6ce06e97dc419ec57edc20c59b7fc2b24fd7e1e1cb2ee0834a7be
products:
  - Salesforce Platform
---

# ApprovalProcess

Represents the metadata associated with an approval process. An approval process automates how records are approved in Salesforce. An approval process specifies each step of approval, including who to request approval from and what to do at each point of the process.

**note:** - To use approval processes on Salesforce Knowledge articles with the Metadata API, the article type must be deployed. For article version (_kav) in approval processes, the supported action types are: Knowledge Action, Email Alert, Field Update, and Outbound Message.
- Send actions and approval processes for email drafts aren’t supported in the Metadata API.
- The metadata doesn’t include the order of active approval processes. Sometimes you have to reorder the approval processes in the destination org after deployment.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ApprovalProcess components have the suffix `.approvalProcess` and are stored in the `approvalProcesses` folder.

## Version

Introduced in API version 28.0.

## Fields

### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Whether the approval process is active.

After an approval process is activated, you can’t add, delete, or change the order of the steps or change its reject or skip behavior, even if the process is inactive.

### allowedSubmitters

- **Type:** [ApprovalSubmitter[]](#approvalsubmitter-type)
- **Required:** No
- **Description:** Required. An array of users who are allowed to submit records for approval.

### allowRecall

- **Type:** boolean
- **Required:** No
- **Description:** Whether to allow submitters to recall approval requests.

If set to `false`, only administrators can recall approval requests.

### approvalPageFields

- **Type:** [ApprovalPageField](#approvalpagefield-type)
- **Required:** No
- **Description:** Specifies which fields to display on the approval page, where the approver goes to approve or reject the record. By default, the approval page displays the following:

If you enable notifications in the Salesforce mobile app, keep in mind that approvers can view this list of fields on a mobile device. Select only the fields necessary for users to decide whether to approve or reject records.
- **Possible values:**
  - **Name** — field
  - **Owner** — field (except for child objects)

### approvalStep

- **Type:** [ApprovalStep[]](#approvalstep-type)
- **Required:** No
- **Description:** An array of approval step definitions.

### description

- **Type:** string
- **Required:** No
- **Description:** Describes the approval process.

### emailTemplate

- **Type:** string
- **Required:** No
- **Description:** Specifies which Classic email template to use for approval requests. If not specified, the default email template is used.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

When an approval process assigns an approval request to a user, Salesforce sends the user an approval request email.

### enableMobileDeviceAccess

- **Type:** boolean
- **Required:** No
- **Description:** Whether users can access an external version of the approval page from any browser, including browsers on mobile devices, without logging in to Salesforce. Corresponds to `Security Settings` in the user interface.

If set to `true`, approval steps can’t have approvers of `type` `adhoc`.

If set to `false`, approvers must log in to Salesforce to access the approval page.

### entryCriteria

- **Type:** [ApprovalEntryCriteria](#approvalentrycriteria-type)
- **Required:** No
- **Description:** Determines which records can enter the approval process. Exclude this field to allow all records to enter the approval process.

When you deploy an approval process with no entry criteria to overwrite an existing approval process with entry criteria, then the entry criteria from the existing process are applied to the deployed process.

### finalApprovalActions

- **Type:** [ApprovalAction](#approvalaction-type)
- **Required:** No
- **Description:** Specifies which workflow actions to execute when all required approvals have been given for a record.

### finalApprovalRecordLock

- **Type:** boolean
- **Required:** No
- **Description:** Whether to keep the record locked after it receives all necessary approvals. Default: `false`.

### finalRejectionActions

- **Type:** [ApprovalAction](#approvalaction-type)
- **Required:** No
- **Description:** Specifies which workflow actions to execute after a record enters the final rejection state.

### finalRejectionRecordLock

- **Type:** boolean
- **Required:** No
- **Description:** Whether to keep the record locked after it’s finally rejected. Default: `false`.

### initialSubmissionActions

- **Type:** [ApprovalAction](#approvalaction-type)
- **Required:** No
- **Description:** Specifies which workflow actions to execute when a record is initially submitted for approval.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the approval process.

### nextAutomatedApprover

- **Type:** [NextAutomatedApprover](#nextautomatedapprover-type)
- **Required:** No
- **Description:** Specifies a standard or custom user hierarchy field that can be used to automatically assign the approver for an approval step.

If you exclude this field, then no approval step can use a user hierarchy field to automatically assign the approver.

### postTemplate

- **Type:** string
- **Required:** No
- **Description:** Post template to use for Approvals in Chatter.

Chatter post approval notifications are only available for approval processes associated with an object that has been enabled for feed tracking.

### processOrder

- **Type:** int
- **Required:** No

### recallActions

- **Type:** [ApprovalAction](#approvalaction-type)
- **Required:** No
- **Description:** Specifies which workflow actions to execute when a pending approval request is withdrawn.

### recordEditability

- **Type:** RecordEditabilityType (enumeration of type string)
- **Required:** Yes
- **Description:** Specifies which users can edit records that are pending approval. When a record is submitted for approval, it’s automatically locked to prevent other users from editing it during the approval process.
- **Possible values:**
  - **AdminOnly** — Records pending approval can be edited by:

- Users with the “Modify All Data” permission
- Users with the “Modify All Records” object-level permission for the given object
  - **AdminOrCurrentApprover** — Records pending approval can be edited by:

- Users with the “Modify All Data” permission
- Users with the “Modify All Records” object-level permission for the given object
- The assigned approver, who must have edit access to the record through user permissions and the organization-wide sharing defaults for the given object

### showApprovalHistory

- **Type:** boolean
- **Required:** No
- **Description:** Whether to add the Approval History related list to the approval page, which is where the approver can view the approval request details and approve or reject the record. The Approval History related list tracks a record through the approval process.

If you also want to add the Approval History related list to record detail and edit pages, use the Salesforce user interface to customize the page layouts for the given object.

## ApprovalAction Type

Represents the actions that occur as a result of an approval process.

### Fields

#### action

- **Type:** [WorkflowActionReference[]](./metadata-workflow.md#workflowactionreference-type)
- **Required:** No
- **Description:** An array of workflow actions to execute.

## ApprovalEntryCriteria Type

Represents the criteria that records must meet to enter the approval process or an approval step. Specify either filter criteria or a formula, but not both.

### Fields

#### booleanFilter

- **Type:** string
- **Required:** No
- **Description:** Filter logic for `criteriaItems`. Exclude this field if you enter a `formula`.

#### criteriaItems

- **Type:** [FilterItem[]](./metadata-customfield.md#filteritem-type)
- **Required:** No
- **Description:** Filter criteria that a record must meet to enter the approval process or approval step.

Approval processes don’t support `valueField` entries in filter criteria.

#### formula

- **Type:** string
- **Required:** No
- **Description:** Formula that must evaluate to true for a record to enter the approval process or approval step.

## ApprovalPageField Type

Represents the selection of fields to display on the approval page, where an approver can view the approval request details and approve or reject the record.

### Fields

#### field

- **Type:** string[]
- **Required:** No
- **Description:** An array of fields that are displayed on the page for the approver to approve or reject the record.

## ApprovalStep Type

Represents a step in the approval process. Approval steps define the chain of approval for a particular approval process. Each step determines which records can advance to that step, who to assign approval requests to, and whether to let each approver’s delegate respond to the requests. The first step specifies what to do if a record doesn’t advance to that step. Later steps specify what happens if an approver rejects the request.

**note:** - The order of the `ApprovalStep` entries in the approval process definition determines the order in which the approval steps are executed.
- After an approval process is activated, you can’t add, delete, or change the order of the steps or change its reject or skip behavior, even if the process is inactive.
- Each approval process supports up to 30 steps.

**note:** The order of the `ApprovalStep` entries in the approval process definition determines the order in which the approval steps are executed. After an approval process is activated, you can’t add, delete, or change the order of the steps or change its reject or skip behavior, even if the process is inactive. Each approval process supports up to 30 steps.

### Fields

#### allowDelegate

- **Type:** boolean
- **Required:** No
- **Description:** Whether to allow delegated approvers in this step of the approval process. A delegated approver is a user appointed by an assigned approver as an alternate for approval requests.

#### approvalActions

- **Type:** [ApprovalAction](#approvalaction-type)
- **Required:** No
- **Description:** Specifies which workflow actions to execute when a record is approved in this step of the approval process.

#### assignedApprover

- **Type:** [ApprovalStepApprover](#approvalstepapprover-type)
- **Required:** Yes
- **Description:** Specifies the assigned approvers for this step of the approval process.

#### description

- **Type:** string
- **Required:** No
- **Description:** Describes the approval step.

#### entryCriteria

- **Type:** [ApprovalEntryCriteria](#approvalentrycriteria-type)
- **Required:** No
- **Description:** Determines which records can enter this step of the approval process.

#### ifCriteriaNotMet

- **Type:** StepCriteriaNotMetType (enumeration of type string)
- **Required:** No
- **Description:** Specifies what to do for records that don't meet the entry criteria.
- **Possible values:**
  - **ApproveRecord** — Approve the request and execute all final approval actions.
  - **RejectRecord** — Reject the request and execute all final rejection actions. This option is available only for the first step in the approval process.
  - **GotoNextStep** — Skip to the next approval step. If you select this option for the first approval step, and a record doesn’t meet the entry criteria for any other step, the record is rejected.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the approval step.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique name of the approval step. It must contain only underscores and alphanumeric characters, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. The requirement for uniqueness is only within the specific approval process.

#### rejectBehavior

- **Type:** [ApprovalStepRejectBehavior](#approvalsteprejectbehavior-type)
- **Required:** No
- **Description:** Required, except for the first step in the approval process. Specifies what happens if the approver rejects the request during this approval step, unless it's the first step in the approval process.

If the approver rejects the request in the first step in the approval process, the reject behavior is determined by the `finalRejectionActions`.

#### rejectionActions

- **Type:** [ApprovalAction](#approvalaction-type)
- **Required:** No
- **Description:** Specifies which workflow actions to execute when a record is rejected in this step of the approval process.

## ApprovalStepApprover Type

Represents the assigned approvers for an approval step. Each step supports up to 25 approvers.

### Fields

#### approver

- **Type:** [Approver[]](#approver-type)
- **Required:** No
- **Description:** An array of assigned approvers for this step of the approval process.

#### whenMultipleApprovers

- **Type:** RoutingType (enumeration of type string)
- **Required:** No
- **Description:** Specifies how to handle approval or rejection when multiple approvers are assigned to the step.
- **Possible values:**
  - **Unanimous** — (Default) Require unanimous approval from all approvers for this step. If any of the approvers reject the request, the approval request for this step is rejected.
  - **FirstResponse** — Approve or reject based on the first response.

## ApprovalStepRejectBehavior Type

Represents what happens if the approver rejects the request during this approval step, unless it's the first step in the approval process. For the first step in the approval process, the reject behavior is determined by the approval process's final rejection actions.

### Fields

#### type

- **Type:** StepRejectBehaviorType (enumeration of type string)
- **Required:** Yes
- **Description:** Not allowed in the first step of the approval process.
- **Possible values:**
  - **RejectRequest** — Rejects the request even if previous steps were approved. Salesforce performs all rejection actions specified for this step and all final rejection actions.
  - **BackToPrevious** — Rejects the request, and returns the approval request to the previous approver. Salesforce performs all rejection actions specified for this step.

## ApprovalSubmitter Type

Represents a user or set of users who can submit records for approval.

### Fields

#### submitter

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Identifies a specific user or set of users who can submit records for approval. This field is required, except when the following types are specified and the `submitter` field is ignored:

Example:

```
<allowedSubmitters> 
    <type>allInternalUsers</type>
</allowedSubmitters>  
<allowedSubmitters>
    <submitter>myGroup</submitter>
    <type>group</type>
</allowedSubmitters>
```
- **Possible values:**
  - **owner**
  - **creator**
  - **allInternalUsers**

#### type

- **Type:** ProcessSubmitterType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Type of user or set of users who can submit records for approval.
- **Possible values:**
  - **group**
  - **role**
  - **user**
  - **roleSubordinates**
  - **roleSubordinatesInternal**
  - **owner**
  - **creator**
  - **partnerUser**
  - **customerPortalUser**
  - **portalRole**
  - **portalRoleSubordinates**
  - **allInternalUsers** — all Salesforce users in the organization

## Approver Type

Represents an assigned approver for an approval step. Check out Considerations for Setting Approvers in Salesforce Help.

### Fields

#### name

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Identifies an assigned approver. This field is required, except when the `type` is one of the following and the `name` is ignored:
- **Possible values:**
  - **adhoc**
  - **userHierarchyField**

#### type

- **Type:** NextOwnerType (enumeration of type string)
- **Required:** Yes
- **Description:** Combined with the specified `name`, `type` identifies an assigned approver.
- **Possible values:**
  - **adhoc** — The approver for the step must be selected manually. For the first step, the submitter selects the approver. For the second and later steps, the approver for the previous step selects the approver. For this value, exclude the `name` field.
  - **user** — A user in your organization. For this value, enter a username for the `name` field.
  - **userHierarchyField** — A user specified in a standard or custom user hierarchy field, such as the standard `Manager` field. For this value, exclude the `name` field. The user hierarchy field must be defined in the nextAutomatedApprovers for the approval process.
  - **relatedUserField** — A user specified in a user lookup field on the submitted record, such as the `Last Modified By` field. For this value, enter the name of the user lookup field for the `name` field.
  - **queue** — Automatically assign to a queue. For this value, enter the name of the queue for the `name` field.

## NextAutomatedApprover Type

Represents the user hierarchy field to use as the next automated approver for the approval process. If defined, the user specified in the hierarchy field can be automatically assigned as the approver in one or more approval steps.

### Fields

#### useApproverFieldOfRecordOwner

- **Type:** boolean
- **Required:** No
- **Description:** Required. Whether the first executed approval step uses the specified `userHierarchyField` in the record owner’s user record—instead of the submitter’s user record—as the approver. All remaining steps use the specified `userHierarchyField` in the user record of the preceding step’s approver.

#### userHierarchyField

- **Type:** string
- **Required:** Yes
- **Description:** Required. Standard or custom user hierarchy field whose value specifies which user to assign as the approver. For example, the standard `Manager` hierarchy field can be used to assign approvers for employee PTO (paid time off) requests.

## Declarative Metadata Sample Definition

The following is an example of an ApprovalProcess component:

```
<?xml version="1.0" encoding="UTF-8"?>
<ApprovalProcess xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>false</active>
    <allowRecall>false</allowRecall>
    <allowedSubmitters>
        <type>owner</type>
    </allowedSubmitters>
    <allowedSubmitters>
        <submitter>USSalesRep</submitter>
        <type>role</type>
    </allowedSubmitters>
    <allowedSubmitters>
        <submitter>MarketingGroup</submitter>
        <type>group</type>
    </allowedSubmitters>
    <allowedSubmitters>
        <submitter>kcooper@example.com</submitter>
        <type>user</type>
    </allowedSubmitters>
    <approvalPageFields>
        <field>Name</field>
        <field>Owner</field>
        <field>MyLeadCustomField__c</field>
        <field>Address</field>
    </approvalPageFields>
    <approvalStep>
        <allowDelegate>false</allowDelegate>
        <approvalActions>
            <action>
                <name>LeadApprovedTask1</name>
                <type>Task</type>
            </action>
            <action>
                <name>LeadApprovedTask2</name>
                <type>Task</type>
            </action>
        </approvalActions>
        <assignedApprover>
            <approver>
                <type>adhoc</type>
            </approver>
        </assignedApprover>
        <label>Step1</label>
        <name>Step1</name>
        <rejectionActions>
            <action>
                <name>LeadRejectedTask</name>
                <type>Task</type>
            </action>
        </rejectionActions>
    </approvalStep>
    <approvalStep>
        <allowDelegate>false</allowDelegate>
        <assignedApprover>
            <approver>
                <type>userHierarchyField</type>
            </approver>
        </assignedApprover>
        <entryCriteria>
            <criteriaItems>
                <field>Lead.CreatedDate</field>
                <operation>greaterThan</operation>
                <value>3/25/2013</value>
            </criteriaItems>
            <criteriaItems>
                <field>User.IsActive</field>
                <operation>notEqual</operation>
                <value>true</value>
            </criteriaItems>
        </entryCriteria>
        <ifCriteriaNotMet>ApproveRecord</ifCriteriaNotMet>
        <label>Step2</label>
        <name>Step2</name>
        <rejectBehavior>
            <type>RejectRequest</type>
        </rejectBehavior>
    </approvalStep>
    <approvalStep>
        <allowDelegate>true</allowDelegate>
        <assignedApprover>
            <approver>
                <name>MarketingTeamQueue</name>
                <type>queue</type>
            </approver>
            <approver>
                <name>LastModifiedBy</name>
                <type>relatedUserField</type>
            </approver>
            <approver>
                <name>awheeler@example.com</name>
                <type>user</type>
            </approver>
            <whenMultipleApprovers>FirstResponse</whenMultipleApprovers>
        </assignedApprover>
        <entryCriteria>
            <formula>CONTAINS( MyLeadCustomField__c , 'Salesforce')</formula>
        </entryCriteria>
        <label>Step3</label>
        <name>Step3</name>
        <rejectBehavior>
            <type>BackToPrevious</type>
        </rejectBehavior>
    </approvalStep>
    <emailTemplate>MyFolder/LeadsNewassignmentnotification</emailTemplate>
    <enableMobileDeviceAccess>false</enableMobileDeviceAccess>
    <entryCriteria>
        <criteriaItems>
            <field>Lead.AnnualRevenue</field>
            <operation>greaterThan</operation>
            <value>10500</value>
        </criteriaItems>
        <criteriaItems>
            <field>Lead.MyLeadCustomField__c</field>
            <operation>equals</operation>
            <value>Salesforce</value>
        </criteriaItems>
    </entryCriteria>
    <finalApprovalActions>
        <action>
            <name>LeadEmailContacted</name>
            <type>Alert</type>
        </action>
    </finalApprovalActions>
    <finalApprovalRecordLock>true</finalApprovalRecordLock>
    <finalRejectionActions>
        <action>
            <name>ProcessRejectedMessageAction</name>
            <type>OutboundMessage</type>
        </action>
    </finalRejectionActions>
    <finalRejectionRecordLock>false</finalRejectionRecordLock>
    <initialSubmissionActions>
        <action>
            <name>LeadFieldUpdate</name>
            <type>FieldUpdate</type>
        </action>
        <action>
            <name>NewLeadEmail</name>
            <type>Alert</type>
        </action>
    </initialSubmissionActions>
    <label>SampleProcess</label>
    <nextAutomatedApprover>
        <useApproverFieldOfRecordOwner>false</useApproverFieldOfRecordOwner>
        <userHierarchyField>customlookupuserfield__c</userHierarchyField>
    </nextAutomatedApprover>
    <postTemplate>MyPostTemplate</postTemplate>
    <recallActions>
        <action>
            <name>ProcessRecalledMessageAction</name>
            <type>OutboundMessage</type>
        </action>
    </recallActions>
    <recordEditability>AdminOnly</recordEditability>
    <showApprovalHistory>false</showApprovalHistory>
</ApprovalProcess>
```

## Wildcard Support in the Manifest File

Use the wildcard character `*` (asterisk) in the `package.xml` manifest file to retrieve all approval processes for all objects. You can’t use it to retrieve a subset of approval processes. Syntax such as `Lead.*` isn’t supported. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

