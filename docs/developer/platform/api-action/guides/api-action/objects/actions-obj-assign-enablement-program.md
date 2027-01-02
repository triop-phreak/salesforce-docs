---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36c547e09017b482fd2c5094f0379335d88443594da9f7160766242ae7134a6f
title: Assign Enablement Program
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-assign-enablement-program.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-assign-enablement-program.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69c71987aecdea83181685e94665230d707e3c28496692777c330fa789fff847
products:
  - Salesforce Platform
---

# Assign Enablement Program

Automatically assign a user to an Enablement program based on your determined criteria.

To assign users to an Enablement program, enable the Design and Deliver Enablement Programs user permission.

This object is available in API version 58.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v58.0/actions/standard/assignEnablementProgram`

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`assigneeId`|ID|Required. The ID of the Enablement user to assign to the program.|
|`notificationUserId`|ID|Required. The ID of another Salesforce user to notify when the program assignment is complete. By default, a notification is sent to the user who runs this invocable action. Use `notificationUserId` to specify another user that you want to notify.|
|`programId`|ID|Required. The ID of the program being assigned.|
|`startDate`|ID|Required. The date that assignees can access the program. Dates for Saturdays and Sundays are automatically set to the following Monday.|

## Outputs

None

**See Also**  


-   [*Salesforce Help*: Automating Enablement Program Assignment](https://help.salesforce.com/s/articleView?id=sales.automated_program_assignment.htm&type=5)

