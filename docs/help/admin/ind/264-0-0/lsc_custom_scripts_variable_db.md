---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7b3b70775dba2013bf593359ffae28ed7fc3e2043df41c097a205b7909c63d7
title: Database Variable
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_variable_db.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_variable_db.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f43f8b15a3a30dc0e58b13b23e5236edef2ede624c3e43b2c778b52037f7a777
description: The db object provides access to the database to query records. All db functions are executed synchronously on the Life Sciences Cloud mobile app and asynchronously on desktop. In order to query correctly, use await syntax.
products:
  - Life Sciences
release: "264"
---
# Database Variable

The db object provides access to the database to query records. All db functions are executed synchronously on the Life Sciences Cloud mobile app and asynchronously on desktop. In order to query correctly, use await syntax.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## rowById(entity, id, selectedFields)

Retrieves a record for a given object from the database by using the record ID.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39147e72">Parameter</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39147e75">Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39147e78">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e72 "><samp class="parmname">entity</samp></td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e75 ">String</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e78 ">The name of the object type to retrieve.</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e72 "><samp class="parmname">id</samp></td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e75 ">String</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e78 ">The ID of the record to retrieve.</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e72 "><samp class="parmname">selectedFields</samp></td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e75 ">Array</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e78 ">
            <p>The array of fields to select. </p>
            <p style="margin-bottom:0;">This parameter is supported only on
              desktop.</p>
          </td>

        </tr>
      </tbody>
    </table>

## rowsByEntity(entity, selectedFields)

Retrieves records from the database for a given object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39147e149">Parameter</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39147e152">Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39147e155">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e149 "><samp class="parmname">entity</samp></td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e152 ">String</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e155 ">The name of the object type to retrieve.</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e149 "><samp class="parmname">selectedFields</samp></td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e152 ">Array</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e155 ">
            <p>The array of fields to select.</p>
            <p style="margin-bottom:0;">This parameter is supported only on
              desktop.</p>
          </td>

        </tr>
      </tbody>
    </table>

## query(entity, whereClause, selectedFields)

Retrieves records from the database for a given object based on a WHERE clause.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39147e214">Parameter</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39147e217">Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39147e220">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e214 "><samp class="parmname">entity</samp></td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e217 ">String</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e220 ">The name of the object type to retrieve.</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e214 "><samp class="parmname">whereClause</samp></td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e217 ">String</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e220 ">The SOQL WHERE clause to use in the query. You can use ConditionBuilder to build the
            WHERE clause.</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e214 "><samp class="parmname">selectedFields</samp></td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e217 ">Array</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e220 ">
            <p>The array of fields to select.</p>
            <p style="margin-bottom:0;">This parameter is supported only on
              desktop.</p>
          </td>

        </tr>
      </tbody>
    </table>

## bulkQuery(queries)

Returns a key-value container `[String: [JsDbObject]]` where the key is uniqueRequestKey and the value is an array of queried records.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39147e294">Parameter</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39147e297">Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39147e300">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e294 "><samp class="parmname">uniqueRequestKey</samp></td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e297 ">String</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e300 ">The unique key to use to identify the specific query result.</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e294 "><samp class="parmname">sObjectName</samp></td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e297 ">String</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e300 ">The name of the object type to retrieve.</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e294 "><samp class="parmname">condition</samp></td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e297 ">ConditionEnhancedBuilder</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e300 ">The ConditionEnhancedBuilder object to use for the query.</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e294 "><samp class="parmname">selectedFields</samp></td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e297 ">Array</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39147e300 ">
            <p>The array of fields to select.</p>
            <p style="margin-bottom:0;">This parameter is supported only on
              desktop.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Examples

This is a `query()` example.

```javascript
await db.query(
    "Inquiry",
    await new ConditionBuilder(
        "Inquiry",
        new FieldCondition("Type", "=", "MedicalInquiry")
    ).build(),
    ["Id", "Name", "Status", "Type"]
)
 
/** 
 * Returns arrays of Inquiry records of from the local database. The full query is:
 * "SELECT Id, Name, Status, Type FROM Inquiry WHERE Type = \'MedicalInquiry\'"
 */
```

This is a `bulkQuery()` example.

```javascript
let result = await db.bulkQuery([
   {
       uniqueRequestKey: "inquiryRequest",
       sObjectName: "Inquiry",
       selectedFields: ["Id", "Name", "Status", "Type"],
       condition: new ConditionEnhancedBuilder(
           "Inquiry",
           new FieldCondition("Type", "=", "MedicalInquiry")
       ).build(),
   },
   {
       uniqueRequestKey: "accountRequest",
       sObjectName: "Account",
       selectedFields: ["Id", "Name"],
       condition: new ConditionEnhancedBuilder(
           "Account",
           new FieldCondition("Name", "=", "sForce")
       ).build(),
   },
]);
 
/**
 * These queries are executed: 
 * 
 * "SELECT Id, Name, Status, Type FROM Inquiry WHERE Type = \'MedicalInquiry\'"
 *
 * "SELECT Id, Name FROM Account WHERE Name = \'sForce\'"
 *
 * The results are combined into a single key-value container, where the key is uniqueRequestKey and the value is an array of records. These can be treated as JavaScript objects, and results can be accessed by properties.
 *
 * let inquiryRecords = result.inquiryRequest;
 * let accountRecords = result.accountRequest;
 */
```