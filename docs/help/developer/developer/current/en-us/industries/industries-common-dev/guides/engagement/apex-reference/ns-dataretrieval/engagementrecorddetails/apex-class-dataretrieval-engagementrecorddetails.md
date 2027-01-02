---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fe8f60a065431ceb785127c3e0529acb2ac9f0674aa845073b758b0113c88bd
title: EngagementRecordDetails Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-reference/ns-dataretrieval/engagementrecorddetails/apex-class-dataretrieval-engagementrecorddetails.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-dataretrieval-engagementrecorddetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ede5924e84a7d45ad004ff845d5fa62e7b1d701208dced1f05e1a760f8e7570a
products:
  - Industry Solutions
---

# EngagementRecordDetails Class

Stores the details of the conversation between a customer and an agent, including engagement record ID, start time, end time, and conversation identifier.

## Namespace

[DataRetrieval](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-dataretrieval.md)

- **[EngagementRecordDetails Constructors](#engagementrecorddetails-constructors)**

  Use the `EngagementRecordDetails` constructor to initialize the `EngagementRecordDetails` class that stores the details of the conversation between a customer and an agent.

## EngagementRecordDetails Constructors

Use the `EngagementRecordDetails` constructor to initialize the `EngagementRecordDetails` class that stores the details of the conversation between a customer and an agent.

The `EngagementRecordDetails` class includes these constructors.

- **[EngagementRecordDetails(recordId, conversationIdentifier, startDateTime, endDateTime)](#engagementrecorddetailsrecordid-conversationidentifier-startdatetime-enddatetime)**

  Creates an instance of the `DataRetrieval.EngagementRecordDetails` class to store the ID of the engagement record, conversation ID, start date, and end date associated with a conversation between a customer and an agent.

- **[EngagementRecordDetails()](#engagementrecorddetails)**

  Creates an instance of the `DataRetrieval.EngagementRecordDetails` class.

### `EngagementRecordDetails(recordId, conversationIdentifier, startDateTime, endDateTime)`

Creates an instance of the `DataRetrieval.EngagementRecordDetails` class to store the ID of the engagement record, conversation ID, start date, and end date associated with a conversation between a customer and an agent.

#### Signature

`public EngagementRecordDetails(String recordId, String conversationIdentifier, Datetime startDateTime, Datetime endDateTime)`


#### Parameters

- _recordId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    ID of the engagement record that's associated with the interaction between a customer and an agent.

- _conversationIdentifier_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Unique identifier of a conversation session between a customer and an agent.

- _startDateTime_

  - : Type: [Datetime](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_datetime.htm#apex_methods_system_datetime)

    Date and time the conversation started.

- _endDateTime_

  - : Type: [Datetime](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_datetime.htm#apex_methods_system_datetime)

    Date and time the conversation ended.

### `EngagementRecordDetails()`

Creates an instance of the `DataRetrieval.EngagementRecordDetails` class.

#### Signature

`public EngagementRecordDetails()`

