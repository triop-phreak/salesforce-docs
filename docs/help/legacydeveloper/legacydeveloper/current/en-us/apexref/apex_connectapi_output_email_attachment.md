---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 02092f344301d7214c4ddb7163969fc0005d6d5601679411da79284538ef960d
title: ConnectApi.EmailAttachment
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_email_attachment.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_email_attachment.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ca40188228b545bcacda6a0f0d7bc6a87c1d7164c08d6934eff419ba1d1a03e
description: An email attachment in an email message.
---
# ConnectApi.EmailAttachment

An email attachment in an email message.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| attachment | [ConnectApi.​RecordSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_rec_sum.htm#apex_connectapi_output_rec_sum "Record summary.") | Record summary of the attachment. | 36.0 |
| contentType | String | Type of attachment. | 36.0 |
| fileName | String | Name of the attachment. | 36.0 |

#### See Also

- [ConnectApi.EmailMessageCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_email_message_capability.htm "If a feed element has this capability, it has an email message from a case.")