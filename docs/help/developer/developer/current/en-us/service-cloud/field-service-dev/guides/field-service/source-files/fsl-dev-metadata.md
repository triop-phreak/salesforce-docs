---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c08d2daa4a78f30eca7ede1c0de195bf85891eab492790b6b6cdd280267c963
title: Field Service Metadata API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/fsl-dev-metadata.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de92bf1e8fdc9cb60043aa79de2aacfb1b15aec94e1f45a5e7de6bb705e05d47
products:
  - Field Service
---

# Field Service Metadata API

The following Metadata types are used in Field Service.

The following list links to Metadata API types used in Field Service.

-   [FieldServiceSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_fieldservicesettings.htm)

    Represents an organization’s Field Service settings.

-   [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm)

    Represents the metadata associated with a flow, including its structure, logic, and run-time behavior.

    -   [Flow for Field Service](https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-flow-metadata-api.md)

        Field Service exposes additional actionType values for the FlowActionCall Metadata type.

-   [Skill](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_skills.htm)

    Represents the settings for a skill used for field service or to route chats to reps in Chat, such as the name of the skill and which reps the skills are assigned to.

-   [TimeSheetTemplate](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_timesheettemplate.htm)

    Represents a template for creating time sheets in Field Service. This type extends the Metadata metadata type and inherits its `fullName` field.


