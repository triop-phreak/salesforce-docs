---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b188a55cae6af9a2dcd35d4eea10ed6ebcf9eee3c4b8707995ddafac49003eee
title: ConnectApi.RecordSummary
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_rec_sum.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_rec_sum.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ababe9433a60f08317398c371fff550f73d45806d4ae87dd4c62b6da0d20ca98
description: Record summary.
---
# ConnectApi.RecordSummary

Record summary.

Subclass of [ConnectApi.AbstractRecordView](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstractRecordView.htm "A view of any record in the org, including a custom object record. This object is used if a specialized object, such as User or ChatterGroup, isn’t available for the record type.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| entityLabel | [ConnectApi.EntityLabel](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_entity_label.htm "An entity's label.") | Label of the record’s entity. | 40.0 |

#### See Also

- [ConnectApi.EmailAddress](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_emailAddress.htm "Email address.")
- [ConnectApi.EmailAttachment](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_email_attachment.htm "An email attachment in an email message.")
- [ConnectApi.ReferenceRecordField](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_referenceRecordField.htm "Record field with a label and text value.")
- [ConnectApi.ReferenceWithDateRecordField](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_referenceWithDateRecordField.htm "Record field containing a referenced object that acted at a specific time, for example, “Created By...”.")