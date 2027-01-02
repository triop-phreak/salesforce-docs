---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f20dfad816f1589fceaf17d0fe2d660f8533e35654c2a10e154afe54290bcef
title: RecordTranscripts Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-reference/ns-dataretrieval/recordtranscripts/apex-class-dataretrieval-recordtranscripts.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-dataretrieval-recordtranscripts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 398a79f3771593043e29905e359b173460a884cb1c3f2cea078e1de0cbcdc475
products:
  - Industry Solutions
---

# RecordTranscripts Class

Stores the transcripts of a single interaction session record, such as a messaging session or a voice call.

## Namespace

[DataRetrieval](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-dataretrieval.md)

- **[RecordTranscripts Constructors](#recordtranscripts-constructors)**

  The `RecordTranscripts` class includes these constructors.

## RecordTranscripts Constructors

The `RecordTranscripts` class includes these constructors.

- **[RecordTranscripts(transcripts, recordId)](#recordtranscriptstranscripts-recordid)**

  Creates an instance of the `DataRetrieval.RecordTranscripts` class by using the specified parameters to store the transcripts associated with an engagement record.

- **[RecordTranscripts()](#recordtranscripts)**

  Creates an instance of the `DataRetrieval.RecordTranscripts` class.

### `RecordTranscripts(transcripts, recordId)`

Creates an instance of the `DataRetrieval.RecordTranscripts` class by using the specified parameters to store the transcripts associated with an engagement record.

#### Signature

`public RecordTranscripts(List<DataRetrieval.Transcript> transcripts, String recordId)`


#### Parameters

- _transcripts_

  - : Type: [List\<DataRetrieval.Transcript>](https://developer.salesforce.com/docs/industries/industries-common-dev/transcript/apex-class-dataretrieval-transcript.md#transcript-class)

    The transcripts from a single interaction session between a customer and an agent.

- _recordId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    ID of the interaction session record, such as a messaging session or a voice call.

### `RecordTranscripts()`

Creates an instance of the `DataRetrieval.RecordTranscripts` class.

#### Signature

`public RecordTranscripts()`

