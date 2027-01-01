---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b924abd139be846a45b7bc62720919570e0b5765f2ac7058e7401075a79ea2e
title: upsert Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_function_upsert.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_upsert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68ab5a0d0eb952b648cfb6ba45bff8ffe46c74c03c3f0f24d20b66acb483545f
description: Creates and updates records for the specified objects and returns results to the specified callback method.
products:
  - Life Sciences
release: "264"
---
# upsert Function

Creates and updates records for the specified objects and returns results to the specified callback method.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note To use this function, log a request with Salesforce Support to allowlist the objects that you plan to upsert from the presentation content. For example, to update an account profile within the content, allowlist the Account object.

You can create or update custom objects and supported Life Sciences Customer Engagement objects. To create or update records:

- Assign Read permissions on the specified objects and fieldst to the user.
- Create active object metadata cache configurations for each object and sync them to the Life Sciences Cloud mobile app.

In the current release, you can use the `upsert` function to track interactions within individual presentation pages, such as button clicks. Use a custom object to store the page-level presentation metrics for reporting or processing.

## Syntax

```
PresentationPlayer.upsert(objects, callbackMethod)
```

## Arguments

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69539e111">Argument</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69539e114">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d69539e111 "><code>objects</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69539e114 ">
              <p>An array of objects to create or update records for. </p>
              <ul>
                <li>To create records, specify the object name.</li>

                <li>To update records, specify the ID field that contains the ID or the offline ID.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d69539e111 "><code>callbackMethod</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69539e114 ">The name of the JavaScript method that receives the result of the operation.</td>

          </tr>
        </tbody>
      </table>

## Returns

This function returns an array of IDs of the new or updated records.

## Limitations

This function can’t create or update User, Record Type, Territory, Territory2, and UserTerritory2Association records.

You can’t use this function to create or update related records. To update related records, such as records in a parent-child relationship, use two function calls.

## Example

This example creates records by using the object name.

```
<body>
              <input id="name" style="color: black;">
              <input id="customField" style="color: black;">
              <a href="javascript:save();">Save Record</a>
      </body>
      <script type="text/javascript">
              function save() {
                      let name = document.getElementById("name").value;
                      let customField= document.getElementById("customField").value;
                      PresentationPlayer.upsert([{
                              'sobject': 'Account',
                              'name': name,
                              'customField__c': customField
                      }], 'upsertCallbackMethod');
              }
              function upsertCallbackMethod(data) {
                      console.log(data);
                      PresentationPlayer.alert(JSON.stringify(data));
              }
      </script>
```

This example updates records by using record IDs.

```
<script type="text/javascript">
              function save() {
                      let name = document.getElementById("name").value;
                      let customField= document.getElementById("customField").value;
                      let accountId = allData.customers[0].Id;
                      PresentationPlayer.upsert([{
                              'sobject': 'Account',
                              'id': accountId,
                              'name': name,
                              'customField__c': customField
                      }], 'upsertCallbackMethod');
              }
              function upsertCallbackMethod(data) {
                      if (data.state === 'success') {
                              console.log(data);
                              PresentationPlayer.alert(JSON.stringify(data));
                     } else {
                              PresentationPlayer.alert(data.message + '\n' + data.code);
                     }
              }
      </script>
```

## Errors

This function processes up to 15 records at a time. If you submit more than 15 records, an error occurs.

This function can also return errors if there are failures when creating or updating records. For example, errors can occur when:

- Validation rules fail.
- The user doesn’t have Read or Edit access to the object or field.
- The object or field isn’t supported.
- SQLite database query errors occur.