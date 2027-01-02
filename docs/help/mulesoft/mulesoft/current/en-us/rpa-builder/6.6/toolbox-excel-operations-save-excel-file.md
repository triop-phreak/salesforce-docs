---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8ea226ce16c9443daad71641d96767a21876029afeff025e9060ea24e6c68537
title: Save Excel File
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-excel-operations-save-excel-file.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-excel-operations-save-excel-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 878512c9e2dab5375dbbfaaee2cba2d4167981b6d179046b182073ea92e20902
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.6"
latest: false
---
---
product: RPA Builder
version: 6.6
---

# Save Excel File

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use the Save Excel File Action Step to save the changes to the Excel file being modified inside the
Excel Session at any point of the execution. For example, saving the Excel file after loop
operations serves as a way to prevent data loss in case the workflow execution stops because of an
unknown error. The Excel Session automatically saves the file at the end of its execution.

The Save Excel File Action Step works only inside an Excel Session. Specify the file to modify in
the [Excel Session](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-excel-operations-excel-session).

> [!WARNING] Save Excel File cannot save the file if the Excel Session opens the file in read-only
> mode.

## Properties

This Action Step does not have any specific properties. See [Common Properties](https://docs.mulesoft.com/rpa-builder/6.6/common-properties)
for a list of properties common to all Action Steps.

## Inbound Variables

Save Excel File has no inbound variables.

## Outbound Variables

- **Success** (bool)

  Confirms if the save file operation was successful. If the operation fails (`false`), the workflow
  run state is set to Error.

## See Also

- [Excel Operations](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-excel-operations)
