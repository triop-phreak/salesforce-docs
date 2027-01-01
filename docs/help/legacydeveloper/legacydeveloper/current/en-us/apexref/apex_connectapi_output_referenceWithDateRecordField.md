---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 812dee84747f75ca5ea49eba20bf12f2a690ae5c977f98c61ec2dd704ded03af
title: ConnectApi.ReferenceWithDateRecordField
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_referenceWithDateRecordField.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_referenceWithDateRecordField.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: d09a5b68e28987db38ad72e299a3a8e0ab7f12435d44db5b4aaed2e4de99ef05
description: Record field containing a referenced object that acted at a specific time, for example, “Created By...”.
---
# ConnectApi.ReferenceWithDateRecordField

Record field containing a referenced object that acted at a specific time, for example, “Created By...”.

Subclass of [ConnectApi.LabeledRecordField](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_labeledRecordField.htm "Record field containing a label and a text value.").

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| dateValue | Datetime | Time at which the referenced object acted. | 29.0 |
| reference | [ConnectApi.​RecordSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_rec_sum.htm "Record summary.") | Object referenced by the record field. | 29.0 |