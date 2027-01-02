---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ee40c7f341aae69c294bc305b52ff6759d708be67b8ac8687a7ae34c94c73f1
title: Care Plan Tasks for Health Cloud Empower Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/dev-care-tasks.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/dev-care-tasks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 501dbafd503b5fb7e0a0ad6f98b86fce4e079a5851446ad9653118ad2402d8e7
products:
  - Health
---

# Care Plan Tasks for Health Cloud Empower Component

The Care Plan Tasks for Health Cloud Empower component (HcCommunityTaskList) lets users see tasks associated with a care plan. Members can view only their own tasks, and they can filter the task list to keep track of which tasks are completed.

## Care Plan Tasks Component Attributes

|Attribute|Field Label|Type|Description|
|---------|-----------|----|-----------|
|carePlanId| |string|ID of the care plan or case for a given care team.|
|patientId| |string|The account ID of the person for whom a list of care plan tasks needs to be shown. Setting the patientId shows all tasks for that person (when they have more than one). Setting the carePlanId only shows the details for the referenced care plan. If both are set we prioritize carePlanId and show only one list of care plan tasks.|
|taskFieldSet|Field Set Name|string|Name of the field set that contains the fields you want to display for tasks. The default is HcCarePlanTaskFields (which is part of the Health Cloud managed package).|
|showLabels|Show labels|boolean|Boolean attribute to toggle visibility of the labels that appear in the task list. Default: `true`|
|showAll|Show all tasks|boolean|Toggle visibility of all tasks. (Currently unavailable and has no effect.) Default:`true`|

## Care Plan Tasks Component Events Handled

|Name (Type)|Attributes (Type)|Description|
|-----------|-----------------|-----------|
|HcCommunityEventCarePlanSelected (Application)|<ul><li>carePlanId (string)</li><li>patientId (string)</li></ul>|Event that is fired when a care plan option is selected in the Health Cloud Care Plan Picker component.|
|HcCommunityGlobalEvent|<ul><li>taskId (string)</li><li>selected (boolean)</li></ul>|Event used to update the status of a task when it is checked.|

## Usage

**Use Alongside Another Component**

This component has an event handler for HcCommunityEventCarePlanSelected event.

Your custom component must fire the HcCommunityEventCarePlanSelected event that this component handles. The value passed in the event is CaseId (type string). The Health Cloud package provides the Care Plan Selector component, which registers and fires the HcCommunityEventCarePlanSelected event with CaseId.

**Use as a Child or Nested Component**

This component requires carePlanId (type string) (or accountId or patientId) as input from its parent component. The value of carePlanId must be a valid CaseId value.

**Use in a Case Record or Account Page**

You can use this component in a Lightning record page for the Case and Account object. The Case or Account record page fires the Aura attribute force:hasRecordId that this component handles.

**See Also**  


-   [Admin Guide: Care Plan Tasks for Health Cloud Empower](https://developer.salesforce.com/docs/atlas.en-us.health_cloud.meta/health_cloud/admin_component_care_plan_tasks.htm)

