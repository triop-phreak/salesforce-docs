---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 60eb7ba4ae07d7460867e341933e9fedf2db3c3aab5c795ad4727666f0a134c5
title: ConnectApi.WorkStepPicklistValueAttribute
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_work_step_picklist_value_attribute.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_work_step_picklist_value_attribute.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf040091fda23f779760e34200f0791af91007bc1f6e6918ce38d5db272dc419
description: Work step picklist value attributes.
---
# ConnectApi.WorkStepPicklistValueAttribute

Work step picklist value attributes.

Subclass of [ConnectApi.AbstractPicklistValueAttributes](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_picklist_value_attributes.htm "Picklist value attributes.")

To use work step status picklist value attributes, you must have [Field Service](https://developer.salesforce.com/docs/atlas.en-us.264.0.field_service_dev.meta/field_service_dev/fsl_dev_set_up.htm) enabled in your org.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| sortOrder | Integer | Order in which the work step statuses are displayed in the status category’s picklist. | 66.0 |
| statusCode | String | Status category of the work step. | 66.0 |

For more information, see the [WorkStepStatus object documentation](https://developer.salesforce.com/docs/atlas.en-us.264.0.object_reference.meta/object_reference/sforce_api_objects_workstepstatus.htm).