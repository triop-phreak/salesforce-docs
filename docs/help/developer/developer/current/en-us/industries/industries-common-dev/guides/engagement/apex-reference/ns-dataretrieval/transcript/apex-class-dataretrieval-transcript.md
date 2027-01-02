---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18b17fe39ffc14c9a16825133fb0bde81241fb7d8477ca0ad215533476d2b1df
title: Transcript Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-reference/ns-dataretrieval/transcript/apex-class-dataretrieval-transcript.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-dataretrieval-transcript.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 392fd3b04383ca6c1677f5db6f9fcfc057b7955443cced355abb8501a1b78b48
products:
  - Industry Solutions
---

# Transcript Class

Stores the conversation between customers and agents in written format, specifying the roles of the participants and their messages.

## Namespace

[DataRetrieval](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-dataretrieval.md)

- **[Transcript Constructors](#transcript-constructors)**

  The `Transcript` class includes these constructors.

## Transcript Constructors

The `Transcript` class includes these constructors.

- **[Transcript(role, message)](#transcriptrole-message)**

  Creates an instance of the `DataRetrieval.Transcript` class by using specified parameters to store the role and message of the participants associated with a transcript.

- **[Transcript()](#transcript)**

  Creates an instance of the `DataRetrieval.Transcript` class.

### `Transcript(role, message)`

Creates an instance of the `DataRetrieval.Transcript` class by using specified parameters to store the role and message of the participants associated with a transcript.

#### Signature

`public Transcript(String role, String message)`


#### Parameters

- _role_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Role of the participant in the conversation.

- _message_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Message exchanged during the conversation between a customer and an agent.

### `Transcript()`

Creates an instance of the `DataRetrieval.Transcript` class.

#### Signature

`public Transcript()`

