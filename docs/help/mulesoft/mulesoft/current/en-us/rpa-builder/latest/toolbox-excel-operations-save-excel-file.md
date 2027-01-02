---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7edbaabc997e09aa86e74aa8d2d2f98e57ff6e037eb84426f2cd0b44a79e3fd7
title: Save Excel File
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-excel-operations-save-excel-file.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-excel-operations-save-excel-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 45285b354b02ff89732962df8c336c9612473e82c70823557e2367ee1f84eabc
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

# Save Excel File

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use the Save Excel File action step to save the changes to the Excel file being modified inside the
Excel Session at any point of the execution. For example, saving the Excel file after loop
operations serves as a way to prevent data loss in case the workflow execution stops because of an
unknown error. The Excel Session automatically saves the file at the end of its execution.

The Save Excel File action step works only inside an Excel Session. Specify the file to modify in
the [Excel Session](https://docs.mulesoft.com/rpa-builder/latest/toolbox-excel-operations-excel-session).

> [!WARNING] Save Excel File cannot save the file if the Excel Session opens the file in read-only
> mode.

## Properties

This action step does not have any specific properties. See [Common Properties](https://docs.mulesoft.com/rpa-builder/latest/common-properties)
for a list of properties common to all action steps.

## Inbound Variables

Save Excel File has no inbound variables.

## Outbound Variables

- **Success** (bool)

  Confirms if the save file operation was successful. If the operation fails (`false`), the workflow
  run state is set to Error.

## See Also

- [Excel Operations](https://docs.mulesoft.com/rpa-builder/latest/toolbox-excel-operations)
