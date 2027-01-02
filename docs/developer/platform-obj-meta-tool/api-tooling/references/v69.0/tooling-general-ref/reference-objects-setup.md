---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dee61b5a257a120e1787e40d28c49b2b17e6d65d5a092215575fd3aaa7d7816
title: Setup Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-general-ref/reference-objects-setup.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-general/reference-objects-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3aa72fe1cf0ec519b4066cf3113c0f02fde22d51cd5caedf5f440832bf9d8726
products:
  - Salesforce Platform
---

# Setup Objects

Use setup objects to interact with metadata for declarative development. For example, you can create your own version of Setup, or restrict the amount of data required to push to an app to a mobile phone.

- **[AuthorizedEmailDomain](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-authorizedemaildomain.html)**: Represents an authorized domain for email verification.
- **[BusinessProcess](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-businessprocess.html)**: Represents a business process.
- **[CleanDataService](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-cleandataservice.html)**: Represents a data service that adds and updates data in existing records in an org.
- **[CleanRule](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-cleanrule.html)**: Represents a data integration rule that controls how a data service adds and updates data for existing records in an org.
- **[CompactLayout](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-compactlayout.html)**: Represents the values that define a compact page layout.
- **[CompactLayoutInfo](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-compactlayoutinfo.html)**: Represents the metadata for a custom or standard compact layout.
- **[CompactLayoutItemInfo](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-compactlayoutiteminfo.html)**: Represents a field selected for a compact layout, and the order of that field in the compact layout.
- **[CustomField](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-customfield.html)**: Represents a custom field on a custom object that stores data unique to your organization.
- **[CustomFieldMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-customfieldmember.html)**: Represents the working copy of a field for editing or saving in a MetadataContainer.
- **[CustomObject](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-customobject.html)**: Represents a custom object that stores data unique to your organization. Includes access to the associated CustomObject object and related fields in Salesforce Metadata API.
- **[CustomTab](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-customtab.html)**: Represents a custom tab.
- **[DataAssessmentConfigItem](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-dataassessmentconfigitem.html)**: Represents a saved configuration for a specific vendor’s package for data assessment.
- **[DataIntegrationRecordPurchasePermission](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-dataintegrationrecordpurchasepermission.html)**: Represents Lightning Data purchase credits that a Salesforce admin has granted to users.
- **[DuplicateJobDefinition](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-duplicatejobdefinition.html)**: Setup object defining a job that identifies duplicate record items globally.
- **[DuplicateJobMatchingRuleDefinition](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-duplicatejobmatchingruledefinition.html)**: Setup object specifying a MatchingRule to use with DuplicateJob instances that share a DuplicateJobDefinition.
- **[Document](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-document.html)**: Represents a file that a user has uploaded. Unlike Attachment records, documents are not attached to a parent object.
- **[EmailTemplate](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-emailtemplate.html)**: Represents a template for an email, mass email, list email, or HVS email.
- **[EntityDefinition](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-entitydefinition.html)**: Provides row-based access to metadata about standard and custom objects.
- **[EntityLimit](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-entitylimit.html)**: Represents the limits for an object as displayed in the Setup UI.
- **[FieldDefinition](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-fielddefinition.html)**: Represents a standard or custom field, providing row-based access to field metadata. Contrast FieldDefinition with EntityParticle, which represents each element of a field that can be presented in a user interface. FieldDefinition has parity with metadata type Field.
- **[FieldMapping](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-fieldmapping.html)**: Represents a mapping between fields in an object in the org and fields in a data service. A data service uses two separate field maps: one controls how the data service matches records in an object, and the other controls how the data service adds or updates data for an existing record.
- **[FieldMappingField](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-fieldmappingfield.html)**: Represents a field in an object in the org that maps to a field in a data service.
- **[FieldMappingRow](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-fieldmappingrow.html)**: Represents a field in a data service record that maps to a field in an object record in the org.
- **[FieldSet](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-fieldset.html)**: Represents the metadata for a group of fields.
- **[FlexiPage](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-flexipage.html)**: Represents a Lightning page. A Lightning page is a customizable page composed of regions containing Lightning components.
- **[Flow](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-flow.html)**: Use the Flow object to retrieve and update specific flow versions.
- **[FlowDefinition](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-flowdefinition.html)**: The parent of a set of flow versions.
- **[Group](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-group.html)**: Represents a set of User records. Groups can contain individual users, other groups, or the users in a particular role or territory. In addition, groups can contain all users below a particular role or territory in the hierarchy.
- **[HistoryRetentionJob](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-historyretentionjob.html)**: Represents the body of retained data from the archive, and the status of the archived data.
- **[KeywordList](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-keywordlist.html)**: Represents a list of keywords used in Experience Cloud site moderation.
- **[Layout](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-layout.html)**: Represents a page layout.
- **[LookupFilter](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-lookupfilter.html)**: Represents a lookup filter, which restricts the valid values and lookup dialog results for lookup, master-detail, and hierarchical relationship fields.
- **[MatchingRule](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-matchingrule.html)**: Setup object specifying a MatchingRule to use with DuplicateJob instances that share a DuplicateJobDefinition. Available in Tooling API version 42.0 and later.
- **[MenuItem](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-menuitem.html)**: Represents a menu item.
- **[ModerationRule](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-moderationrule.html)**: Represents a rule used in your Experience Cloud site to moderate member-generated content.
- **[PermissionSet](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-permissionset.html)**: Represents a set of permissions that’s used to grant more access to users without changing their profile or reassigning profiles. Available in API version 28.0 and later.
- **[PermissionSetAssignment](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-permissionsetassignment.html)**: Represents a user’s assignment to a permission set or permission set group. This object is available in API version 22.0 and later.
- **[PermissionSetGroup](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-permissionsetgroup.html)**: Represents a group of permission sets and the permissions within them. Use permission set groups to organize permissions based on job functions or tasks. Then, you can package the groups as needed. Available in Tooling API version 45.0 and later.
- **[PermissionSetGroupComponent](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-permissionsetgroupcomponent.html)**: A junction object that relates the PermissionSetGroup and PermissionSet objects via their respective IDs; enables permission set group recalculation to determine the aggregated permissions for the group. Available in Tooling API version 45.0 and later.
- **[PermissionSetTabSetting](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-permissionsettabsetting.html)**: Represents a tab’s settings for a profile or permission set. Use PermissionSetTabSetting for manipulating tab visibility on profiles and permission sets. Available in Tooling API version 37.0 and later.
- **[Profile](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-profile.html)**: Represents a user profile. A profile defines a user’s permission to perform different functions within Salesforce.
- **[ProfileLayout](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-profilelayout.html)**: Represents a profile layout.
- **[QuickActionDefinition](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-quickactiondefinition.html)**: Represents the definition of a quick action.
- **[QuickActionList](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-quickactionlist.html)**: Represents a list of quick actions.
- **[QuickActionListItem](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-quickactionlistitem.html)**: Represents an item in a quick action list.
- **[RecentlyViewed](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-recentlyviewed.html)**: Represents metadata entities typically found in Setup such as page layout definitions, workflow rule definitions, and email templates that the current user has recently viewed.
- **[RecordType](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-recordtype.html)**: Represents a custom record type.
- **[SearchLayout](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-searchlayout.html)**: Represents a search layout defined for an object.
- **[Scontrol](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-scontrol.html)**: Represents a custom s-control, which is custom content that our system hosts, but client applications execute. An s-control can contain any type of content that you can display or run in a Web browser.
- **[User](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-user.html)**: Represents a user. You can retrieve standard fields on User with the Tooling API, but custom fields can’t be retrieved.
- **[WebLink](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-weblink.html)**: Represents a custom button or link.
- **[ValidationRule](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-validationrule.html)**: Represents a validation rule or workflow rule which specifies the formula for when a condition is met.
- **[WorkflowAlert](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-workflowalert.html)**: Represents a workflow alert. A workflow alert is an email generated by a workflow rule or approval process and sent to designated recipients.
- **[WorkflowFieldUpdate](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-workflowfieldupdate.html)**: Represents a workflow field update.
- **[WorkflowOutboundMessage](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-workflowoutboundmessage.html)**: Represents an outbound message. An outbound message sends information to a designated endpoint, like an external service. Outbound messages are configured from Setup. You must configure the external endpoint and create a listener for the messages using the SOAP API.
- **[WorkflowRule](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-workflowrule.html)**: Represents a workflow rule that is used to fire off a specific workflow action when the specified criteria is met. Includes access to the associated WorkflowRule object in Salesforce Metadata API.
- **[WorkflowTask](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-workflowtask.html)**: Represents a workflow task that is used to fire off a specific workflow action when the specified criteria is met. Includes access to the associated WorkflowRule object in Salesforce Metadata API.
