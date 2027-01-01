---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e793602f59d1c02f5fdede61e243d8669fa5bd205499a52611fe7e5542e4a53c
title: Test Data Source Settings on a Flexcard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_test_data_source_settings_on_a_flexcard_37522.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_test_data_source_settings_on_a_flexcard_37522.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f111afc02fd48b1df6a3ddb7e2955b4c703aff5d61516e9bb242cd6ea0cd37d3
description: Preview a Flexcard with real data by adding test values to runtime variables. The variables populate the dynamic fields in a data source, such as a contextId from an Omnistudio Data Mapper that gets data from an Account.
products:
  - Omnistudio
release: "264"
---
# Test Data Source Settings on a Flexcard

Preview a Flexcard with real data by adding test values to runtime variables. The variables populate the dynamic fields in a data source, such as a contextId from an Omnistudio Data Mapper that gets data from an Account.

1. From the Flexcards home tab, click a version of a Flexcard to open the Flexcard Designer.
2. In the Setup panel, click **\+ Add New** in the **Test Parameters** section.
3. In the **Key** field, enter a test variable name. For example, if your data source is a Data Mapper, enter the variable from the Input Map representing a contextId such as recordId. See [Flexcards Context Variables](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_context_variables_42922.htm&release=264.0.0&type=5 "To provide context to data sources, actions, and other components, add global and local context variables to a Flexcard. All variables are case-sensitive.").
4. In the **Value** field, enter a test variable value. For example, enter a record Id, such as the one found in the URL of an Account page.
5. (Optional) If your returned data has multiple arrays, to return a specific dataset enter its JSON path in **Result JSON Path**. For example, to return just the Cases dataset, enter \[0\]\['Cases'\] if your JSON looks like this:
    
    ```
    {
    [
      "Cases": [
        {
          "Priority": "High",
          "IsEscalated": false,
          "CaseId": "5006g00000FpEz5AAF",
          "Created": "2020-07-22T00:22:42.000Z",
          "Type": "Mechanical",
          "Subject": "Generator won't start",
          "Status": "New",
          "Origin": "Web",
          "Description": "Despite turn the power on and off several times, the generator wouldn't start",
          "CaseNumber": "00001028"
        },
        {
          "Priority": "Medium",
          "IsEscalated": false,
          "CaseId": "5006g00000BsfKkAAJ",
          "Created": "2020-02-27T22:28:20.000Z",
          "Type": "Mechanical",
          "Subject": "Shutting down of generator",
          "Status": "Closed",
          "Origin": "Web",
          "CaseNumber": "00001017"
        }  
      ],
      "Account": {
        "Type": "Customer - Direct",
        "Name": "Edge Communications",
        "Street": "312 Constitution Place\nAustin, TX 78767\nUSA",
        "State/Province": "TX",
        "City": "Austin",
        "Revenue": 139000000
      }
    ]
    }
    ```
6. Click **Save & Fetch** to view the **Test Results**.
    
    ![FlexCards datasource Test Results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/flexcards_datatable_test_results.png)
7. (Optional) Click **JSON** to view test results as JSON.
8. (Optional) Click **Refresh** to see the latest data.