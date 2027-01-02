---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d801bf4c80606f4a03efd74e7ad477fc6483d95a1510978d8f0b04cbc7f45bdf
title: Perform
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/perform.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/perform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2d58b713b2f1df5acd1ad5eb0a9fff36ad0f016a49e78f5a80e56b9302e3f9c
products:
  - Marketing Cloud Engagement
---
# Perform

Use the Perform method to manage asynchronous processes, like sending email, importing subscribers, or starting an import definition.

When you use the Perform method as part of an email send definition, you can override certain aspects of the SenderProfile object.

## Parameters

| Name                   | Data Type                                  | Description                                                                                               |
| ---------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| `Action`               | String                                     | Specifies an action to perform on one or many objects. See the table below for supported perform actions. |
| `Definitions`          | Array of [APIObject](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiobject.md) objects | Specifies a collection of interactions to act upon.                                                       |
| `Options`              | [PerformOptions](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/performoptions.md)        | Optionally specifies more processing options.                                                             |
| `OverallStatus`        | String                                     | Specifies the overall status of the request.                                                              |
| `OverallStatusMessage` | String                                     | Specifies the overall status message of the request.                                                      |
| `RequestID`            | String                                     | A unique identifier for the request.                                                                      |

## Supported Perform Actions

- AudienceDefinition

  - build
  - clone
  - totalcount
  - count

- AudienceSegmentDefinition

  - Count

- Campaign

  - start
  - stop
  - cancel (reserved for future use)
  - pause (reserved for future use)

- ContentValidation

  - validate

- DataExtractActivity

  - start

- EmailSendDefinition

  - start
  - test
  - GetMaxCount
  - stop (reserved for future use)
  - pause (reserved for future use)
  - restart (reserved for future use)

- ExtractDefinition

  - start

- FileTransferActivity

  - start

- FileTrigger

  - start

- FilterActivity

  - start

- GroupDefinition

  - start

- ImportDefinition

  - start

- MessageSendActivity

  - start

- PlatformApplication

  - publish
  - deploy

- ProgramManifestTemplate

  - start

- Send

  - If ID property is specified

    - pause
    - resume
    - cancel

  - If no ID property is specified, the API ignores the Action parameter.

- SMSSendActivity

  - start

- SystemEntityOperation

  - start

## Related Items

[SenderProfile Object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/senderprofile.md)
