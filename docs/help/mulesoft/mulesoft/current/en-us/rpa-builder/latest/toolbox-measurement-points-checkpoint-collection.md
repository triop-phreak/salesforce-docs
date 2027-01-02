---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 611e7fef60f5e8478b8bd00285f763b93f592ee2c3bdbce951401fe85c6a400b
title: Checkpoint Collection
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-measurement-points-checkpoint-collection.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-checkpoint-collection
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1342ce86ed8841f2b6b640aa0be748d2378aed49b39b9ec3eb48e049346d69f0
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Checkpoint Collection

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Checkpoint Collection action step enables you to collect all timer values from the Checkpoint
action steps configured in an Activity Workflow.

Because all Checkpoint values are determined at the end of the workflow, you can only place this
action step in the Workflow Finalization section.

## Properties

- **Checkpoint Label**

  The label for the name of the checkpoint in the output JSON. Maximum length: 50 characters.

- **Reached Label**

  The label for the reached status of the checkpoint in the output JSON. Maximum length: 50
  characters.

- **Touch Time Label**

  The label for the touch time in the output JSON. The touch time is a timestamp from the last time
  the checkpoint was touched. Maximum length: 50 characters.

- **Value Label**

  The label for the value of the checkpoint in the output JSON. Maximum length: 50 characters.

> [!WARNING] The properties panel does not validate the maximum label length. Ensure that you
> validate JSON labels and output by using the Wizard.

## Inbound Variables

This action step contains no inbound variables.

## Outbound Variables

- **Checkpoint Collection**

  The collection of captured checkpoint values in a JSON list, represented as a String.

## Wizard

![50%](/mulesoft/current/en-us/rpa-builder/latest/_images/checkpoint-collection-wizard.png)

- **Settings for JSON labels**

  - **Checkpoint Label**

    The label for the name of the checkpoint in the output JSON. Maximum length: 50 characters.

  - **Reached Label**

    The label for the reached status of the checkpoint in the output JSON. Maximum length: 50
    characters.

  - **Value Label**

    The label for the value of the checkpoint in the output JSON. Maximum length: 50 characters.

  - **Touch Time Label**

    The label for the touch time in the output JSON. The touch time is a timestamp from the last
    time the checkpoint was touched. Maximum length: 50 characters.

The **Preview JSON Output** shows a preview of the resulting JSON based on the configured Checkpoint
action steps in the Workflow.

## See Also

- [Checkpoint](https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-checkpoint)

- [Workflow Finalization](https://docs.mulesoft.com/rpa-builder/latest/workflow-finalization)
