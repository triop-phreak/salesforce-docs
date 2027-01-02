---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0da503144dcec70305cad61751e3f714ef9a81eeb33d4022e1f244271796542a
title: DataRetrieval Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-reference/ns-dataretrieval/apex-namespace-dataretrieval.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-namespace-dataretrieval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00846d39a7d8cd8eafdbc6bc8d9ef6cc38c85d0a9449863382f25a6b1bcf5eb7
products:
  - Industry Solutions
---

# DataRetrieval Namespace

The `DataRetrieval` namespace provides classes to store the record details and conversation transcripts between customers and agents.

The `DataRetrieval` namespace includes these classes.

- **[Engagement Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/engagement/apex-class-dataretrieval-engagement.md#engagement-class)**

  Stores the object name and ID of an engagement record. An engagement record represents an engagement interaction, a messaging session, or a voice call between a customer and an agent.

- **[Engagements Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/engagements/apex-class-dataretrieval-engagements.md#engagements-class)**

  Stores the a list of `DataRetrieval.Engagement` records.

- **[EngagementRecordDetails Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/engagementrecorddetails/apex-class-dataretrieval-engagementrecorddetails.md#engagementrecorddetails-class)**

  Stores the details of the conversation between a customer and an agent, including engagement record ID, start time, end time, and conversation identifier.

- **[EngagementRecordDetailsList Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/engagementrecorddetailslist/apex-class-dataretrieval-engagementrecorddetailslist.md#engagementrecorddetailslist-class)**

  Stores the `DataRetrieval.EngagementRecordDetails` records.

- **[ObjectDetailsRepresentation Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/objectdetailsrepresentation/apex-class-dataretrieval-objectdetailsrepresentation.md#objectdetailsrepresentation-class)**

  Stores the details of an object and its associated records so that you can use the data for object summarization.

- **[RecordDetailsRepresentation Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/recorddetailsrepresentation/apex-class-dataretrieval-recorddetailsrepresentation.md#recorddetailsrepresentation-class)**

  Stores the details of an individual record, including its associated field data.

- **[FieldDetailsRepresentation Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/fielddetailsrepresentation/apex-class-dataretrieval-fielddetailsrepresentation.md#fielddetailsrepresentation-class)**

  Stores the field names and their values associated with a record, which can later be used for various operations or data processing tasks.

- **[RecordTranscripts Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/recordtranscripts/apex-class-dataretrieval-recordtranscripts.md#recordtranscripts-class)**

  Stores the transcripts of a single interaction session record, such as a messaging session or a voice call.

- **[RecordTranscriptsList Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/recordtranscriptslist/apex-class-dataretrieval-recordtranscriptslist.md#recordtranscriptslist-class)**

  Stores the transcripts from multiple interaction sessions between customers and agents.

- **[Transcript Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/transcript/apex-class-dataretrieval-transcript.md#transcript-class)**

  Stores the conversation between customers and agents in written format, specifying the roles of the participants and their messages.
