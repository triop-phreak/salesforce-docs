---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03a93709716888d5b6960c38ba02ed3d373baafe9bd250f5912d83c493312a3d
title: RecordTranscriptsList Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-reference/ns-dataretrieval/recordtranscriptslist/apex-class-dataretrieval-recordtranscriptslist.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-dataretrieval-recordtranscriptslist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6fe3d62840cdaf5ea10dad8ea09f46349428b60654c1c48fe1a53ced05315b3
products:
  - Industry Solutions
---

# RecordTranscriptsList Class

Stores the transcripts from multiple interaction sessions between customers and agents.

## Namespace

[DataRetrieval](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-dataretrieval.md)

- **[RecordTranscriptsList Constructors](#recordtranscriptslist-constructors)**

  The `RecordTranscriptsList` class includes these constructors.

## RecordTranscriptsList Constructors

The `RecordTranscriptsList` class includes these constructors.

- **[RecordTranscriptsList(conversations, conversationsTokens)](#recordtranscriptslistconversations-conversationstokens)**

  Creates an instance of the `DataRetrieval.RecordTranscriptsList` class by using specified parameters to store the transcripts associated with engagement records.

- **[RecordTranscriptsList()](#recordtranscriptslist)**

  Creates an instance of the `DataRetrieval.RecordTranscriptsList` class.

### `RecordTranscriptsList(conversations, conversationsTokens)`

Creates an instance of the `DataRetrieval.RecordTranscriptsList` class by using specified parameters to store the transcripts associated with engagement records.

#### Signature

`public RecordTranscriptsList(List<DataRetrieval.RecordTranscripts> conversations, Integer conversationsTokens)`


#### Parameters

- _conversations_

  - : Type: [List\<DataRetrieval.RecordTranscripts>](https://developer.salesforce.com/docs/industries/industries-common-dev/recordtranscripts/apex-class-dataretrieval-recordtranscripts.md#recordtranscripts-class)

    List of transcripts from multiple interaction sessions between customers and agents.

- _conversationsTokens_

  - : Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_integer.htm#apex_methods_system_integer)

    Number of tokens of conversation transcripts.

### `RecordTranscriptsList()`

Creates an instance of the `DataRetrieval.RecordTranscriptsList` class.

#### Signature

`public RecordTranscriptsList()`

