---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d896b7ea13fe29707be8ba5b48d953e44ff8e67946f8d5560f45bde698865467
title: Create a Flow to Delete Person Examination Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_a_flow_to_delete_person_examination_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_flow_to_delete_person_examination_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a0afeeed0f09affdb0696e26a56d0d53b0e62c68ba4ed32e52e5c0424b89976
description: Automatically delete child records when you delete a parent Person Examination record.
products:
  - Education
release: "264"
---
# Create a Flow to Delete Person Examination Records

Automatically delete child records when you delete a parent Person Examination record.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Education Cloud represents standardized tests data that an applicant submits as records on the Person Examination object. Some standardized tests have a two-deep hierarchy of records, including a parent Person Examination record and child Person Examination records. For example, the ACT has a composite score and individual scores for areas such as Science and Math. We recommend that you create a flow that deletes the child records when you delete a parent Person Examination record.

![Diagram showing the flow to delete person examination records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_delete_person_exam_flow.png)

## Flow Element Details

This table describes what each element does in the flow.

 
| Flow Element | What Does It Do? |
| --- | --- |
| Start | Deletion of a person examination record triggers the flow. |
| Get Child Person Examination Records | Finds the child person examination records where the ParentPersonExaminationId lookup field is equal to the Id of the deleted person examination record. |
| Child Records Count | Assigns the count of the query result from the previous step to a variable called ChildRecordSize. This variable determines whether to run the delete step. |
| Check Record Count | If the value in ChildRecordSize is zero, the default outcome is followed, and the flow ends. If the value is greater than zero, the Delete Child Person Examination Records element runs next. |
| Delete Child Person Examination Records | Deletes the person examination records in the collection queried by the Get Child Person Examination Records element. Then the flow ends. |

See Also:

- [Flow Builder](https://help.salesforce.com/s/articleview?id=platform.flow.htm&type=5)