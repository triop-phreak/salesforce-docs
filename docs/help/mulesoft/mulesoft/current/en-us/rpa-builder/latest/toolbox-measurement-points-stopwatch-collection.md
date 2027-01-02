---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 77df8c35f6f673c8a8d9167cfd433deb2f66c131904d73948913ae9e9afe80a2
title: Stopwatch Collection
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-measurement-points-stopwatch-collection.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-stopwatch-collection
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 908d7e025fcd63fcd56ede0c8b1076181ff094b2fb1fb4635dfd4beac384a81f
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

# Stopwatch Collection

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Stopwatch Collection action step enables you to collect all timer values from the _Stopwatch_
and the _General Timer_ Actions Steps configured in an Activity Workflow.

Because all Stopwatch values are determined at the end of the workflow, you can only place this
action step in the Workflow Finalization section.

## Properties

- **Json Labels**

  - **Reached Label**

    The label for the Stopwatch Reached State in the output JSON. Maximum length: 50 characters.

  - **Timer Label**

    The label for the Stopwatch Name in the output JSON. Maximum length: 50 characters.

  - **Touch Time Label**

    The label for the touch time in the output JSON. The touch time is a timestamp from the last
    time the checkpoint was touched. Maximum length: 50 characters.

  - **Value Label**

    The label for the Stopwatch Value in the output JSON. Maximum length: 50 characters.

> [!WARNING] The properties panel does not validate the maximum label length. Ensure that you
> validate JSON labels and output by using the Wizard.

## Inbound Variables

This action step contains no inbound variables.

## Outbound Variables

- **Stopwatch Timer Collection**

  The collection of captured stopwatch values in a JSON list, represented as a String.

## Wizard

![50%](/mulesoft/current/en-us/rpa-builder/latest/_images/stopwatch-collection-wizard.png)

- **Settings for JSON labels**

  - **Timer Label**

    The label for the Stopwatch Name in the output JSON.

  - **Reached Label**

    The label for the Stopwatch Reached State in the output JSON.

  - **Value Label**

    The label for the Stopwatch Value in the output JSON.

  - **Touch Time Label**

    The label for the touch time in the output JSON. The touch time is a timestamp from the last
    time the checkpoint was touched. Maximum length: 50 characters.

The **Preview JSON Output** section shows a preview of the resulting JSON based on the configured
Stopwatch action steps in the Workflow.

## See Also

- [Stopwatch](https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-stopwatch)

- [General Timer Start](https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-general-timer-start)

- [Workflow Finalization](https://docs.mulesoft.com/rpa-builder/latest/workflow-finalization)
