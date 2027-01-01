---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09749b9d1aff1e1f90aeec597056cd0d1cd29c8c8a8678e4b1c3f7fcf17fecf1
title: Considerations for Working with Cross-Object Field History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_cross_object_field_history_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_cross_object_field_history_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c4c56815cbd1e64598b1637a472d9ad47580ca8c80f1d54cfe96ff151811db6
description: Go through the considerations and limitations before you turn on Field History Tracking to use the Cross-Object Field History in your Salesforce org.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations for Working with Cross-Object Field History

Go through the considerations and limitations before you turn on Field History Tracking to use the Cross-Object Field History in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

Consider these points when you work with Cross-Object Field History.

- Enable the Field History Tracking to use the Cross-Object Field History in your Salesforce org.
- Field History Tracking supports up to 20 fields per object. With the Field Audit Trail (FAT) add-on, this can be increased to 60 fields. If you need to track more than 60 fields, request approval from Salesforce to track up to 100 fields per object.
- The Cross-Object Field History Lightning web component shows up to 200 records. To narrow down the results, modify the filter criteria.
- You can’t track changes to:
    - Formula, rollup summary, or autonumbered fields
    - Created By and Last Modified By fields
    - Fields that have the AI Prediction checkbox selected
    - Expected Revenue field on opportunities
- For updates to multiselect picklist and large text field values, select the fields under Track changes only.
- Field history tracking supports custom objects in managed packages. However, if the package developer updates the package field history settings, Salesforce doesn’t update those settings during package upgrades.
- If both the new and old values of the Created field are blank, it means the record is being created for the first time.
- You can add up to 5 child nodes for each parent node.
- Field History tracking doesn't track the new values of fields added during the creation of a new record. Hence, Cross-Object Field History doesn't track these changes.
- History records are retrieved based on the date range specified by the user, with a default range of three months.
- The object filter operates in conjunction with the date filter. It doesn't function independently.
- The parent records are retrieved first, followed by the child object records. For example, if the parent record exceeds the threshold limit of 200 records, sometimes the child records ‌won’t retrieved. The threshold is reduced based on the payload time for optimal performance.
- For optimal performance, create graphs using the following recommendations:
    - Max Nested Depth Level: 4 (This is the maximum number of nested vertical objects)
    - Max Child Nodes Per Level: 5 (This is the maximum number of horizontal child objects)
    - Total Records: 200 or less.

#### See Also

- [_Salesforce Help:_ Track Object Field History](https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history_for_standard_objects.htm&language=en_US)