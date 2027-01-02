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
the [Excel Session](toolbox-excel-operations-excel-session).

> [!WARNING] Save Excel File cannot save the file if the Excel Session opens the file in read-only
> mode.

## Properties

This action step does not have any specific properties. See [Common Properties](common-properties)
for a list of properties common to all action steps.

## Inbound Variables

Save Excel File has no inbound variables.

## Outbound Variables

- **Success** (bool)

  Confirms if the save file operation was successful. If the operation fails (`false`), the workflow
  run state is set to Error.

## See Also

- [Excel Operations](toolbox-excel-operations)
