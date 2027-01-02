---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d7461076a115309040ad5c105ad2cbcaf6848d39f9362e896f1d4a20c61dbfa
title: Timeline for Health Cloud Empower Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/dev-timeline.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/dev-timeline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b773edae65756996cf5f15dd45d20a152fea114e4dc7371b52c1e23dd2cdcab8
products:
  - Health
---

# Timeline for Health Cloud Empower Component

The Timeline for Health Cloud Empower component lets people see their past, current, and future healthcare events.

The HcCommunityTimeline component displays lists of events for a care plan. The events are shown on three tabs: Today (always shown); Past (can be excluded); and Future (can be excluded). This component is similar to the care team and tasks list in that it handles the plan selected event.

The Community Timeline component filter allows you to select the type of events you want displayed in the timeline by picking from a set of view configuration options.

**note:** In the following tables, **Label** refers to the label for the field in the Experience Builder and the Lightning App Builder. Attributes that do not have a label use a default unless set by a custom use of the component.

|Name|Label|Type|Description|
|----|-----|----|-----------|
|carePlanId| |string|ID of the care plan or case for a given care team.|
|patientId| |string|Account ID of the person for whom to show care plan members. Setting patientId shows all care plans for that person. Setting carePlanId shows only the details for the referenced care plan. If both are set, carePlanId is used.|
|showPastActivity|Show past events|boolean|Flag indicates if the Past tab is included to display past timeline activity. Default is `true`.|
|showFutureActivity|Show future events|boolean|Flag indicates if the Future tab is included to display future timeline activity. Default is `true`.|
|pageReloadSize|Page Reload Size|double|Number of activities to be loaded when a care plan is selected, **Show More** button is clicked, or when filters are changed.|
|picklistDefaultOptionTextForTimeline|Text instructing users to select a care plan to view timeline events.|string|Default: *Select a care plan to view timeline events*.|

|Name (Type)|Attributes (Type)|Description|
|-----------|-----------------|-----------|
|HcCommunityEventCarePlanSelected (Application)|<ul><li>carePlanId (string)</li><li>patientId (string)</li></ul>|Event that is fired when a care plan option is selected in the Health Cloud Care Plan Picker component.|

- Use Alongside Another Component

    - : This component has an event handler for HcCommunityEventCarePlanSelected event.

      Your custom component must fire HcCommunityEventCarePlanSelected event that this component handles. The value passed in the event is CaseId (type String). Health Cloud package provides a component, Care Plan Selector, that registers and fires HcCommunityEventCarePlanSelected event with CaseId.

- Use as a Child or Nested Component

    - : This component would require carePlanId (type String) as input from its parent component. The value of the carePlanId must be a valid CaseId value.

- Use in a Case Record Page

    - : This component can be used in Lightning Record Page for Case object. The Case Record Page sets the recordId attribute to the case Id since it implements the force:hasRecordId interface.

**See Also**  


-   [Admin Guide: Timeline for Health Cloud Empower](https://developer.salesforce.com/docs/atlas.en-us.health_cloud.meta/health_cloud/admin_component_timeline.htm)

