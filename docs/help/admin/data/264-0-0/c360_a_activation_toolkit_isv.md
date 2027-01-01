---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5ec0c6bd0c22fb09a4683ecabe540414235028483ec50326fe14b92a04327ac
title: JSON Metadata Usage and Examples for External Activation Platforms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activation_toolkit_isv.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activation_toolkit_isv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a9602559a56fb602cc4c6ff3d65b7e1b9087f39d4c55d2aad7b5786168b09b3
description: Here are the JSON examples followed by the field descriptions and best practices to help you define your external activation platform.
products:
  - Data 360
release: "264"
---
# JSON Metadata Usage and Examples for External Activation Platforms

Here are the JSON examples followed by the field descriptions and best practices to help you define your external activation platform.

Sample JSON for Output Grouping by PER\_USER

`{   { "name": "abc-user-identifiers", "apiName": "abc_user_identifiers", "description": "Activation platform to activate only user identifiers", "platformType": "Advertising", "outputGrouping": "PER_USER", "refreshFrequency": "TWENTY_FOUR", "refreshMode": "FULL", "connector": { "connectorType": "S3", "bucketName": "example-uswest2-cdp001-sample-data", "exportDirectory": "datacloud-activations" }, "activationAttributes": [ { "displayName": "Hashed Email", "destinationName": "EmailAddress", "objectName": "ContactPointEmail", "fieldName": "Email", "isRequired": true, "applyHash": true, "isIdentifier": true }, { "displayName": "Hashed Phone", "destinationName": "PhoneNumber", "objectName": "ContactPointPhone", "fieldName": "E164FormattedPhoneNumber", "isRequired": true, "applyHash": true, "isIdentifier": true }, { "displayName": "Hashed Digital id value", "destinationName": "DigitalIdValue", "objectName": "ContactPointDigitalId", "fieldName": "DigitalIdValue", "isRequired": true, "applyHash": true, "isIdentifier": true } ], "fields": [ { "name": "AccountId", "helpText": "", "isRequired": true, "isHidden": false, "type": "Text" }, { "name": "AccountName", "helpText": "", "isRequired": false, "isHidden": true, "type": "Text",  "values": [ { "isDefault": true, "value": "Name of your account" } ] } ], "activationPlatformCustomMetadata": { "connectorType": "S3", "accessKey": "DUMMY1234EXAMPLE5678KEY", "secretKey": "dUmMySeCrEtKeY12345EXAMPLE67890" }, "activationPlatformAdditionalMetadata": { "hashMethod": "SHA256", "outputProperties": { "outputFormat": "CSV", "compression": "GZIP", "maxFileSizeInMB": 128, "maxRecordsPerFile": 1000000, "minRecordsPerFile": 10000, "outputPartitions": 20, "delimiter": "COMMA" }, "partnerSupportedIds": [ { "destinationName": "DigitalIdValue", "supportedIdTypes": [ "Google", "Facebook", "Trade desk", "Instagram" ] } ], "subscriberOverrideOptions": {}, "supportCustomAttributes": false } }`

Sample JSON for Output Grouping by PER\_SEGMENT

`{ "name": "abc-segment", "apiName": "abc_segment", "description": "ActivationTest platform to activate user identifiers and additional match keys", "platformType": "Advertising", "outputGrouping": "PER_SEGMENT", "refreshMode": "FULL", "connector": { "connectorType": "S3", "bucketName": "example-uswest2-cdp001-sample-data", "exportDirectory": "datacloud-activations" }, "activationAttributes": [ { "displayName": "First Name", "destinationName": "fName", "objectName": "Individual", "fieldName": "FirstName", "isRequired": true, "applyHash": false, "isIdentifier": false }, { "displayName": "Last Name", "destinationName": "lname", "objectName": "Individual", "fieldName": "LastName", "isRequired": false, "applyHash": false, "isIdentifier": false }, ​​{ "displayName": "Hashed Digital id value", "destinationName": "DigitalIdValue", "objectName": "ContactPointDigitalId", "fieldName": "DigitalIdValue", "isRequired": true, "applyHash": true, "isIdentifier": true }, { "displayName": "Hashed Email", "destinationName": "EmailAddress", "objectName": "ContactPointEmail", "fieldName": "Email", "isRequired": false, "applyHash": true, "isIdentifier": true } ], "fields": [ { "name": "AccountId", "helpText": "", "isRequired": true, "isHidden": false, "type": "Text" }, { "name": "AccountName", "helpText": "", "isRequired": false, "isHidden": false, "type": "Text" } ​​], "activationPlatformCustomMetadata": { "connectorType": "S3", "accessKey": "DUMMY1234EXAMPLE5678KEY", "secretKey": "dUmMySeCrEtKeY12345EXAMPLE67890" }, "activationPlatformAdditionalMetadata": { "hashMethod": "SHA256", "outputProperties": { "outputFormat": "CSV", "compression": "GZIP", "maxFileSizeInMB": 128, "maxRecordsPerFile": 1000000, "minRecordsPerFile": 10000, "outputPartitions": 20, "delimiter": "COMMA" }, "partnerSupportedIds": [ { "destinationName": "DigitalIdValue", "supportedIdTypes": [ "Google", "Facebook", "Trade desk", "Instagram" ] } ], "subscriberOverrideOptions": {}, "supportCustomAttributes": false } }`

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:15.898251192368837%">
          <col style="width:18.362480127186007%">
          <col style="width:7.949125596184419%">
          <col style="width:14.387917329093797%">
          <col style="width:10.81081081081081%">
          <col style="width:10.81081081081081%">
          <col style="width:10.890302066772655%">
          <col style="width:10.890302066772655%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185308e63">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185308e66">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185308e69">Required (Y/N)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185308e72">Allowed Values</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185308e75">Sub Fields</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185308e79">Allowed Values</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185308e82">Sub Fields Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185308e85">Required (Y/N)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e63 ">name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e66 ">Name of the activation platform</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e69 ">Y</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e75 ">NA</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e82 ">NA</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e63 ">apiName</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e66 ">Unique API name of the activation platform</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e69 ">Y</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e75 ">NA</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e82 ">NA</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e63 ">description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e66 ">A short description of the activation platform</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e69 ">Y</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e75 ">NA</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e82 ">NA</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e63 ">platformType</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e66 ">Specifies the type of activation platform</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e69 ">Y</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e72 ">
              <p dir="ltr">Advertising</p>
              <p dir="ltr">Publishing</p>
              <p dir="ltr">Analytics</p>
              <p dir="ltr">Marketing</p>
              <p style="margin-bottom:0;" dir="ltr">Technology</p>
            </td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e75 ">NA</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e82 ">NA</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e63 ">logoUrl</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e66 ">The URL of the Activation Platform logo</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e69 ">N</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e75 ">NA</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e82 ">NA</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e63 ">outputGrouping</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e66 ">Specifies how the activation payload output is delivered to the partner. Output
              grouping by segment groups all attributes within a segment into a single file, while
              output grouping by user identifier activates each user identifier in a separate
              file, such as CSV. This field can't be modified during the edit workflow.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e69 ">Y</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e72 ">
              <p dir="ltr">PER_SEGMENT </p>
              <p style="margin-bottom:0;" dir="ltr">PER_USER</p>
            </td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e75 ">NA</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e82 ">NA</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e63 ">refreshMode</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e66 ">Refresh mode for the activation platform. For<code> "outputGrouping":
                  "PER_USER" </code>only Full is supported.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e69 ">Y</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e72 ">
              <p dir="ltr">INCREMENTAL </p>
              <p style="margin-bottom:0;" dir="ltr"> FULL</p>
            </td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e75 ">NA</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e82 ">NA</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e63 ">refreshFrequency</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e66 ">Refresh frequency for the activation platform. Applicable only when
              <code>"outputGrouping": "PER_USER" </code>is true
            </td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e69 ">Y</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e72 ">TWENTY_FOUR</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e75 ">NA</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e82 ">NA</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e63 ">periodicFullRefresh</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e66 ">Indicates how often you want to schedule a full refresh for Incremental
              Refresh. Applicable only when <code>"outputGrouping": "PER_SEGMENT" </code> is
              true and refresh mode is incremental.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e69 ">Y </td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e72 ">
              <p dir="ltr">REFRESH_30</p>
              <p style="margin-bottom:0;" dir="ltr">REFRESH_60</p>
            </td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e75 ">NA</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e82 ">NA</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">NA</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e63 ">connector</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e66 ">Amazon S3 Connector details </td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e69 ">Y</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">
              <p dir="ltr">"connectorType"</p>
              <p dir="ltr">"bucketName"</p>
              <p style="margin-bottom:0;" dir="ltr">"exportDirectory"</p>
            </td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 "><strong>exportDirectory: </strong>The folder path where the data is exported.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e63 ">activationPlatformCustom Metadata</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e66 ">Contains the connector credential details.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e69 ">Y</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">
              <p dir="ltr">"connectorType"</p>
              <p dir="ltr">"accessKey"</p>
              <p style="margin-bottom:0;" dir="ltr">"accessSecret"</p>
            </td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e82 ">NA</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d185308e63 ">fields</td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d185308e66 ">An array containing details of the activation target fields. Add
              at least one field (for example, Account ID). You can add a maximum of five
              fields.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" rowspan="6" style="text-align:center;vertical-align:top;" headers="d185308e69 ">Y</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"name"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">The name of the field to be displayed in the activation target.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"helpText"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 "> A short descriptive text providing guidance for the field in the activation
              target.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"isRequired"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e79 ">
              <p dir="ltr">true</p>
              <p style="margin-bottom:0;" dir="ltr">false</p>
            </td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">Indicates whether the field is required. A required field can't be hidden, and
              vice versa.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"isHidden"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e79 ">
              <p dir="ltr">true</p>
              <p style="margin-bottom:0;" dir="ltr">false</p>
            </td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">A required field can't be hidden, and vice versa. Hidden fields must always
              have a default value.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"type"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">The data type defined by the user based on the field requirement.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">
              <p dir="ltr">"values"</p>
              <p dir="ltr">"isDefault"</p>
              <p style="margin-bottom:0;" dir="ltr">"value"</p>
            </td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">This is optional unless <code>"isHidden": true</code>, in which case, you
              must set <code>"isDefault": true</code> and provide a default value as shown in
              the example. Hidden fields must always have a default value.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d185308e63 ">activationAttributes</td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d185308e66 ">The attributes array contains all attributes that you allow your
              customers to map, including details on required and optional attributes. After
              defining an attribute, it can’t be removed during edit flow. </td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d185308e69 ">Y</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"objectName"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">This is used as a hint for customers and it refers to the data model object
              (DMO) name . This helps customers map destination fields to Data 360 DMO
              attributes during activation mapping. For the<code> ContactPointDigitalId</code>
              DMO, the object name must be<code> "ContactPointDigitalId"</code>.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e85 ">N (Read further for specific conditions where this field is required.)</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"fieldName"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">
              <p style="margin-bottom:0;" dir="ltr">This is used as a hint for customers and it refers to the attribute
                name in the DMO for the corresponding destination field. This helps customers map
                destination fields to Data 360 DMO attributes during the activation mapping
                process.</p>
            </td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"displayName"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">The user-friendly name for the corresponding
              <samp class="parmname">destinationName</samp>, which is displayed on the right side of the
              activation mapping interface.
            </td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"destinationName"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">Refers to the destination schema field name. This
              <samp class="parmname">destinationName</samp> is used as the column header in the exported
              file (for example, CSV) when the output is grouped by segment. When the output is
              grouped by a user identifier, ‌<samp class="parmname"> destinationName</samp> is used as the
              name of the folder that’s created automatically for each user identifier. This field
              can’t be Id, ID, or id for any of the activation attributes. This field value is
              displayed as the<code>Preferred Attribute Name</code>in the Contact Point
              filtering page.
            </td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"isRequired"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e79 ">
              <p dir="ltr">true</p>
              <p style="margin-bottom:0;" dir="ltr">false</p>
            </td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">Indicates whether this attribute is a required field.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"isIdentifier"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e79 ">
              <p dir="ltr">true</p>
              <p style="margin-bottom:0;" dir="ltr">false</p>
            </td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">Indicates whether this attribute is used as a user identifier.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">
              <p style="margin-bottom:0;" dir="ltr">"applyHash"</p>
            </td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e79 ">
              <p dir="ltr">true</p>
              <p style="margin-bottom:0;" dir="ltr">false</p>
            </td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">Indicates whether the attribute value should be hashed during Activation. It is
              recommended to set this flag to "true" for user identifier fields, unless partners
              prefer to retain the original values without hashing.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d185308e63 ">activationPlatformAdditional Metadata</td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d185308e66 ">This object contains additional metadata that partners can
              configure as needed. </td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" rowspan="11" style="text-align:center;vertical-align:top;" headers="d185308e69 ">NA</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"hashMethod"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e79 ">"SHA256"</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e82 ">NA</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e85 ">Required if any field is set to <code>"applyHash": true</code></td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">
              <p dir="ltr">“outputProperties"</p>
              <p style="margin-bottom:0;" dir="ltr">"outputFormat"</p>
            </td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e79 ">
              <p dir="ltr">CSV</p>
              <p dir="ltr">JSON</p>
              <p style="margin-bottom:0;" dir="ltr">PARQUET</p>
            </td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e82 ">NA</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"compression"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e79 ">
              <p dir="ltr">GZIP</p>
              <p dir="ltr">BZIP2</p>
              <p style="margin-bottom:0;" dir="ltr">NONE</p>
            </td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e82 ">NA</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">Y</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"maxFileSizeInMB"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e79 ">Defaults to 128 MB if not configured</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">Make sure that no file exceeds the specified file size. Recommended to not
              exceed 512 MB. </td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"maxRecordsPerFile"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e79 ">Defaults to 1 million records per file if not configured</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">Make sure that no file contains more than the specified number of records.
              Recommended to not exceed 5 million.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"minRecordsPerFile"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e79 ">Min -1</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">The minimum number of records that must be present in a file.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"outputPartitions”</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e79 ">Min -1</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">Controls the number of files created in the output payload.</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e85 ">N</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"delimiter”</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e79 ">
              <p dir="ltr">COMMA</p>
              <p dir="ltr">SEMICOLON</p>
              <p dir="ltr">TAB</p>
              <p dir="ltr">PIPE</p>
              <p dir="ltr">COLON</p>
              <p dir="ltr">TILDE</p>
              <p dir="ltr">CARET</p>
              <p dir="ltr">HASH</p>
              <p dir="ltr">UNDERSCORE</p>
              <p dir="ltr">BROKEN_PIPE</p>
              <p style="margin-bottom:0;" dir="ltr">SLASH</p>
            </td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e82 ">NA</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e85 ">Required if the output format is CSV</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"partnerSupportedIds"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e82 ">NA</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d185308e85 "> Required if <samp class="parmname"> ContactPointDigitalId</samp> is used
              as objectName in<samp class="parmname"> activationAttributes</samp></td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"destinationName"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">The field name on the destination schema which accepts Digital identifiers.
              Once defined, this can’t be changed during edit flow.</td>

          </tr>
          <tr class="">
            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e72 ">NA</td>

            <td data-label="Sub Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e75 ">"supportedIdTypes"</td>

            <td data-label="Allowed Values" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d185308e79 ">NA</td>

            <td data-label="Sub Fields Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e82 ">The digital identifier types supported by the partner (for example, Google,
              Meta, Instagram).</td>

            <td data-label="Required (Y/N)" class="slds-cell-wrap" style="vertical-align:top;" headers="d185308e85 "> Required if<samp class="parmname"> ContactPointDigitalId</samp> is used as objectName
              in<samp class="parmname"> activationAttributes</samp></td>

          </tr>
        </tbody>
      </table>

## Guidelines to Prevent JSON Validation Errors

- The apiName value can't contain spaces.
- When outputGrouping is set to `PER_USER`, make sure that all the activation attributes are configured as identifiers by setting isIdentifier to true.
- When outputGrouping is set to `PER_SEGMENT`, make sure that at least one attribute is an identifier by setting isIdentifier to true‌.
- Specify the hash method as "hashMethod": "SHA256" in activationPlatformAdditionalMetadata when atleast one attribute is set to “applyHash” : true.
- The array of fields in the activation target must contain at least one entry, but can’t exceed five entries. AccountId is a required field. Use the field "name": "AccountId" as provided in the sample JSON. Don’t update or remove this field.
- If you’re including ContactPointDigitalId as objectName in the attributes list, provide the "PartnerSupportedIds" object in the activationPlatformAdditionalMetadata. Make sure that the destinationName for ContactPointDigitalId matches the destinationName specified in “partnerSupportedIds.” Don’t use Id, ID, or id as the destinationName for any of the activation attributes.
- If the destinationName of an activationAttribute matches the destinationName of partnerSupportedIds, specify the objectName for such an activationAttribute as "objectName": "ContactPointDigitalId".
- If partnerSupportedIds is defined, specify the supportedIdTypes, and don't enter null for the destinationName field.
- At least one supportedIdTypes must be retained when updating the JSON.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important After creating the package and setting up the activation platform, don't update the JSON to change `outputGrouping`, `destinationName`, or remove activation attributes or `supportedIdTypes`. These changes could impact existing customers who have already set up activations using these configurations.

## Best Practices and Recommendations

- For email data normalization to work, set the preferred destinationName for email to EmailAddress(case-sensitive).
- Set "applyHash" : true at each attribute level if you want to hash the user identifier values for attributes such as email and phone.
- After activation, certain folders are automatically created in the Amazon S3 bucket with the preferred destinationName. However, when the Contact Point Digital Id DMO is used, the values specified by the ISV partner in the supportedIdTypes field are used as folder names.
- For optimal performance, it's recommended not to exceed 512 MB for maxFileSizeInMB. If this optional field isn't configured, it defaults to 128 MB.
- It's recommended to not exceed 5,000,000 maxRecordsPerFile. If this optional field isn't configured, the system defaults to 1,000,000 records.
- Including maxFileSizeInMB and maxRecordsPerFile values make sure that each output file stays within the specified size and record count limits.
- Make sure that minRecordsPerFile is less than or equal to maxRecordsPerFile, if configured.
- The outputPartitions controls the number of files generated in the output location per activation run. When output is grouped by segment, the outputPartitions defined in the JSON is applied per segment publish, which is considered ‌an activation run. See [Find External Activation Platform Segments in Cloud File Storage](https://help.salesforce.com/s/articleView?id=data.c360_a_package_external_activation_platform_find_metadata.htm&release=264.0.0&type=5 "After admins install your external activation platform, you can receive segments to Cloud File Storage (Amazon S3). For each activation target, you receive a success file, metadata file, and activation output files once a day for each identifier type when the output is grouped by user identifiers (PER_USER). Because files arrive only once a day, there’s a delay between Data 360 customers updating segments and those changes arriving to S3.") for more information.
- When the platform output is grouped per user identifier, then the 24-hour refresh frequency is considered as an activation run for each activation target created by the customer. See [Find External Activation Platform Segments in Cloud File Storage](https://help.salesforce.com/s/articleView?id=data.c360_a_package_external_activation_platform_find_metadata.htm&release=264.0.0&type=5 "After admins install your external activation platform, you can receive segments to Cloud File Storage (Amazon S3). For each activation target, you receive a success file, metadata file, and activation output files once a day for each identifier type when the output is grouped by user identifiers (PER_USER). Because files arrive only once a day, there’s a delay between Data 360 customers updating segments and those changes arriving to S3.") for more information.
- outputPartitions and minRecordsPerFile determine how data is divided into partitions. If outputPartitions is set, it takes precedence. Otherwise, partitions are calculated based on minRecordsPerFile and the total number of records in all the output files. If the outputPartitions field isn't configured, the total record count is divided by minRecordsPerFile value to calculate the number of partitions.
- In the PartnerSupportedIds section, include under supportedIdTypes only those attributes that are mapped to ContactPointDigitalId in the activationAttributes section. For example, exclude email and phone attributes from supportedIdTypes if they aren’t mapped to ContactPointDigitalId.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note When the exportDirectory is set to `"exportDirectory": "/"`, activation files are uploaded to the root directory of the specified S3 bucket. A date-based folder structure is automatically created and maintained to organize the exported files.