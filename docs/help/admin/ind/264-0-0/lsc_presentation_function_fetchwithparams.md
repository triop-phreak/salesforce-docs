---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc6e715ff4082a425dd0063cd7f71d804dc514cc8570df74451456f98c5bec82
title: fetchWithParams Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_function_fetchwithparams.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_fetchwithparams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fba13a111fe8d881fccd7a839bc683863321c1babf1877f1fc1bf0175bd0d117
description: Queries data that’s not already returned in Mustache variables, and returns results to the specified callback method.
products:
  - Life Sciences
release: "264"
---
# fetchWithParams Function

Queries data that’s not already returned in Mustache variables, and returns results to the specified callback method.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

You can query the User, Account, Record Type, Territory2, UserTerritory2Association, Life Sciences objects, and custom objects. To query records:

- Assign Read permissions on the queried objects and fields to the user.
- Create active object metadata cache configurations exist for each object and sync them to the Life Sciences Cloud mobile app.

## Syntax

```
PresentationPlayer.fetchWithParams(query, params, callbackMethod)
```

## Arguments

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45402e102">Argument</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45402e105">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d45402e102 "><code>query</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45402e105 ">
              <p>The SOQL query as a string, or the query locator value for subsequent fetches. You can
                include Mustache variables within queries.</p>
              <p>In the <code>query</code> parameter,
                specify these values.</p>
              <ul>
                <li><code>object</code>: The API name of the object.</li>

                <li><code>fields</code>: A comma-separated list of field API names.</li>

                <li><code>where</code>: Optional. A WHERE condition that references field API
                  names.</li>

                <li><code>order by</code>: Optional. The field to order the query by.</li>

                <li><code>limit</code>: Optional. The maximum number of records to return.</li>

              </ul>
              <p>The WHERE clause supports:</p>
              <ul>
                <li>These logical operators: <code>AND</code>, <code>OR</code>,
                  <code>NOT</code>
                </li>

                <li>These comparison operators: <code>IN</code>, <code>LIKE</code>,
                  <code>=</code>, <code>&lt;</code>, <code>&gt;</code>
                  <p>To use the IN operator, surround values in brackets, for example, <code>"Id IN
            {\”val1\”,\”val2\”}"</code>.</p>
                </li>

                <li>These SOQL keywords.<ul>
                    <li><code>SELECT</code> statements with column names, relations, and aggregate
                      functions, but without subqueries</li>

                    <li><code>FROM</code> statements with only one object name</li>

                    <li><code>GROUP BY</code> columns or aggregate functions</li>

                    <li><code>HAVING</code> statements</li>

                    <li><code>WHERE</code> statements that support subqueries and literal sets</li>

                    <li><code>LIMIT</code> and <code>OFFSET</code> functions</li>

                    <li><code>ORDER BY</code> functions</li>

                  </ul>
                </li>

                <li>These literals.<ul>
                    <li><code>INT</code></li>

                    <li><code>FLOAT</code></li>

                    <li><code>STRING</code></li>

                    <li><code>NULL</code></li>

                    <li><code>BOOLEAN</code></li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d45402e102 "><code>params</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45402e105 ">
              <p>Optional. The ability to specify the batch size. </p>
              <p>In the <code>params</code>
                argument, use the <code>batchSize</code> attribute to set the number of records to
                return in each call.</p>
              <p style="margin-bottom:0;">Each call can return a maximum of 100 records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d45402e102 "><code>callbackMethod</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45402e105 ">The name of the JavaScript method that receives the query results.</td>

          </tr>
        </tbody>
      </table>

## Returns

This function returns a JSON result.

  
| Field Name | Type | Description |
| --- | --- | --- |
| `records` | Array<Object> | The result data. |
| `done` | Boolean | Indicates whether all data has been queried (`true`) or not (`false`). |
| `totalSize` | Integer | The total number of records processed in the query. |
| `queryLocator` | String | A unique SQL identifier that can be used in future requests. |
| `state` | String | The request status, such as success or error. |

## Usage

Regardless of batch size, queries can return a maximum of 100 records. This example sets the batch size to 75 records.

```
PresentationPlayer.fetchWithParams('SELECT FirstName, LastName, Name, Email, Phone, Username FROM User WHERE Id = ' + userId', {'batchSize': 75}, getCurrentUserRecordCallback');
```

If you don't specify the batch size, the `fetchWithParams` function queries 15 records by default. To query additional records when using smaller batch sizes, use the `queryLocator` variable.

This example uses the `queryLocator` variable.

```
function getAccounts() {
            PresentationPlayer.fetchWithParams('SELECT Id FROM Account', {'batchSize': 15}, 'getAccountsCallback');
    // Return 15 records
    }
    
    function getAccountsCallback(data) {
    // Process records
            PresentationPlayer.fetchWithParams(data.queryLocator, 'getAccountsCallback');
    }
```

## Example

```
<script type="text/javascript">
     var configData;
     document.addEventListener('PresentationDOMContentLoaded', function(event) => {
         configData = event.data; 
      
         function getCurrentUserRecord() {
             let userId = ' \' ' + configData.parameters.id + ' \' ';
             PresentationPlayer.fetchWithParams('SELECT FirstName, LastName, Name, Email, Phone, Username FROM User WHERE Id = ' + userId, {'batchSize': 75}, 
              'getCurrentUserRecordCallback');
         }
         function getCurrentUserRecordCallback(data) {
             if (data.state === 'success') {
                 const html = data.records.map((el)=>{
                     console.log('User Name: ', el.Name);
                     console.log('User Email: ', el.Email);
               });
             } else {
                 PresentationPlayer.alert(data.message + '\n' + data.code);
             }
         }
     </script>
```

## Errors

This function returns an error when:

- The query can’t access or find a record.
- A SQL error occurs.