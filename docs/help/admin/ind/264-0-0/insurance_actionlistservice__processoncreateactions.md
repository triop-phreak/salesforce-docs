---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25ffefd29c07e500bcd913fcb933a9d37151b1ea86a1b82b427e22fb4ec3fc00
title: ActionListService:processOnCreateActions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_actionlistservice__processoncreateactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_actionlistservice__processoncreateactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfcf74e178de21539c6f24d324a1194145993014a4713c4a8ca5ec580048c6f1
description: This service executes the Vlocity Action set on the State Model version of the object.
products:
  - Insurance
release: "264"
---
# ActionListService:processOnCreateActions

This service executes the Vlocity Action set on the State Model version of the object.

Because the **OnCreate** action is designed to execute when the object is created, this method can be called after the insert trigger of the target object. The service executes the **OnCreate** actions associated with the list of object Ids passed to it.

Or, this service can pass a map of optional parameters, which are passed to the **OnCreate** action that is going to be executed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

This service is not like the other services that implement **VlocityOpenInterface2**. The signature for this service is:

```
processOnCreateActions(List<Id> objectIds, Map<String, Object> output, Map<String, Object> options
```

Class: `ActionListService`

Method: `processOnCreateActions`

## How It Works

1. The service takes the list of object Ids and finds the state model, state model version, and the **OnCreate** Vlocity Action associated with the state model version level.
2. The service executes the invoke method defined in the action.
    
    The input for the action is the object Id under the key "id." Example: "Id": "0Q06g000000ZE7vCAG"
3. The service passes the result of the execution in the output map with the **objectId** and **OnCreate** output.

## Input Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136261e126">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136261e132">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d136261e126 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">objectIds</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136261e132 ">
              <p style="margin-bottom:0;">A list of object Ids that the user wants to sent to the
                <strong class="uicontrol">OnCreate</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d136261e126 ">
              <p style="margin-bottom:0;">Option map</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136261e132 ">
              <p style="margin-bottom:0;">Map of options that the user wants to send to the
                <strong class="uicontrol">OnCreate</strong> action
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Not applicable because the input is a list of object Ids.

## Output JSON

See the following sample output JSON.

```
{
  "0Q06g000000ZE7vCAG": {
    "Status": "Success"
  }
}
```