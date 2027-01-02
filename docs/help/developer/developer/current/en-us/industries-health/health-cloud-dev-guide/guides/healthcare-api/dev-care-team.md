---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 370a0a21dd919cf0b4db5052af4ea76436beac12bdfb9a44f21569da5db226cd
title: Care Team for Health Cloud Empower Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/dev-care-team.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/dev-care-team.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40a2d383127715b0ecb21666277d000bc2687ea6f554ca440e485f8b7c59ab91
products:
  - Health
---

# Care Team for Health Cloud Empower Component

The Care Team for Health Cloud Empower component (HcCommunityCareTeamList) displays details for members of the care team.

HcCommunityPatientCard controls the fields and the order in which they appear for the patient or member in the community. HcCommunityTeamMembers controls which fields appear for the rest of the team members in the site and their order.

## Care Team Component Attributes

|Attribute|Field Label|Type|Description|
|---------|-----------|----|-----------|
|carePlanId| |string|ID of the care plan or case for a given care team.|
|patientId| |string|Account ID of the person for whom to show care plan members. Setting patientId shows all care plans for that person. Setting carePlanId shows only the details for the referenced care plan. If both are set, carePlanId is used.|
|patientFieldSet|Patient Field Set Name|string|Name of the field set on the User object. Retrieves the fields to display for the patient or member. Default is `HcPatientInfoFields` (which is part of the Health Cloud managed package).|
|teamMemberFieldSet|Team Member Field Set Name|string|Name of the field set that contains the fields to display for the team members. Default is `HcTeamMemberInfoFields` (which is part of the Health Cloud managed package).|
|showLabels|Show labels|boolean|Boolean attribute to toggle label visibility. Default is `true`.|
|includeOwner|Include owner in list|boolean|Toggle to show the care plan owner in the list of care team members. Default is `false`.|
|carePlanOwnerRoleLabel|Care Plan Owner Role Name|string|Label text for the name of the care plan owner's role. For example, if a nurse practitioner creates and owns the care plan, you can show Nurse Practitioner as the role instead of the default.|

## Care Team Component Events Handled

|Name (Type)|Attributes (Type)|Description|
|-----------|-----------------|-----------|
|HcCommunityEventCarePlanSelected (Application)|<ul><li>carePlanId (string)</li><li>patientId (string)</li></ul>|Event that is fired when a care plan option is selected in the Health Cloud Care Plan Picker component.|

## Usage

**Use Alongside Another Component**

This component has an event handler for HcCommunityEventCarePlanSelected event.

Your custom component must fire the HcCommunityEventCarePlanSelected event that this component handles. The value passed in the event is CaseId (type string). The Health Cloud package provides the Care Plan Selector component, which registers and fires the HcCommunityEventCarePlanSelected event with CaseId.

**Use as a Child or Nested Component**

This component requires carePlanId (type string) (or accountId or patientId) as input from its parent component. The value of carePlanId must be a valid CaseId value.

**Use in a Case Record or Account Page**

You can use this component in a Lightning record page for the Case and Account object. The Case or Account record page fires the Aura attribute force:hasRecordId that this component handles.

**See Also**  


-   [Admin Guide: Care Team for Health Cloud Empower](https://developer.salesforce.com/docs/atlas.en-us.health_cloud.meta/health_cloud/admin_component_care_team_list_properties.htm)

