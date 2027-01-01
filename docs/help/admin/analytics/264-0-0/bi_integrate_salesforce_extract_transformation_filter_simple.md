---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd057ac509aeb2472c95894d08335e7eea0fbbd38c5c1fd0bd57abfd40994daf
title: Structured Filter in sfdcDigest Transformation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_salesforce_extract_transformation_filter_simple.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_salesforce_extract_transformation_filter_simple.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd41b280886ddc13d8073d822cc7d3cafe5a0fdf26254b9f8421dd66a16fdad2
description: You define a structured filter using JSON syntax.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Structured Filter in sfdcDigest Transformation

You define a structured filter using JSON syntax.

A structured filter uses the following JSON syntax for each filter condition.

```
{ 
"field": "<field name>", 
"operator": "<operator>", 
"value": "<value>"|"["<value 1>", "<value 2>"]", 
"isQuoted": true|false}
```

The value can be a number, date, string, list of strings, or [date literal](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-dateformats.html). CRM Analytics automatically quotes strings unless you set `isQuoted` to true, which indicates that the string is already quoted.

You can use one of the following operators in a filter condition.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d87047e67">Operator</th>
          <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d87047e70">Comment</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Operator" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e67 ">=</td>

          <td data-label="Comment" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e70 ">
            <p dir="ltr">Filter condition is true if the value in the field equals the specified value.
              String comparisons using the equals operator are case-insensitive.</p>
            <p dir="ltr">Example:</p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"filterConditions": [
   {
   "field": "OwnerId",
   "operator": "=",
   "value": "0056A0000020jzDQAQ" 
   }
]</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Operator" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e67 ">!=</td>

          <td data-label="Comment" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e70 ">
            <p dir="ltr">Filter condition is true if the value in the field does not equal the specified
              value.</p>
            <div dir="ltr">
              <p>Example (using backslashes to escape double quotes in a string value):
              </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"filterConditions": [
   {
   "field": "Nickname__c",
   "operator": "!=",
   "value": ""Sammy"" 
   }
]</code></pre>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Operator" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e67 ">&gt;</td>

          <td data-label="Comment" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e70 ">
            <p dir="ltr">Filter condition is true if the value in the field is greater than the specified
              value.</p>
            <div dir="ltr">
              <p>Example:
              </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"filterConditions": [
   {
   "field": "Amount",
   "operator": "&gt;",
   "value": "100000"
   }
]</code></pre>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Operator" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e67 ">&lt;</td>

          <td data-label="Comment" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e70 ">
            <p dir="ltr">Filter condition is true if the value in the field is less than the specified
              value.</p>
            <div dir="ltr">
              <p>Example (using a date literal):
              </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"filterConditions": [
   {
   "field": "CloseDate",
   "operator": "&lt;",
   "value": "THIS_MONTH",
   "isQuoted": false 
   }
]</code></pre>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Operator" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e67 ">&gt;=</td>

          <td data-label="Comment" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e70 ">
            <p dir="ltr">Filter condition is true if the value in the field is greater than or equal to
              the specified value.</p>
            <div dir="ltr">
              <p>Example:
              </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"filterConditions": [
   {
   "field": "Amount",
   "operator": "&gt;=",
   "value": "100000"
   }
]</code></pre>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Operator" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e67 ">&lt;=</td>

          <td data-label="Comment" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e70 ">
            <p dir="ltr">Filter condition is true if the value in the field is less than or equal to the
              specified value.</p>
            <div dir="ltr">
              <p>Example (using a SOQL function):
              </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"filterConditions": [
   {
   "field": "CALENDAR_YEAR (CreatedDate)",
   "operator": "&lt;=",
   "value": "2015",
   "isQuoted": true
   }
]</code></pre>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Operator" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e67 ">LIKE</td>

          <td data-label="Comment" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e70 ">
            <p dir="ltr">Filter condition is true if the value in the field matches the specified value.
              The LIKE operator is similar to the LIKE operator in SQL; it
              provides a mechanism for matching partial text strings and supports
              wildcards.</p>
            <ul>
              <li dir="ltr">The % and _ wildcards are supported for the LIKE operator.</li>

              <li dir="ltr">The % wildcard matches zero or more characters.</li>

              <li dir="ltr">The _ wildcard matches exactly 1 character.</li>

              <li dir="ltr">The LIKE operator is supported for string fields only.</li>

              <li dir="ltr">The LIKE operator performs a case-insensitive match.</li>

              <li dir="ltr">The LIKE operator supports escaping of special characters % or _. Use a
                backslash (\) to escape special characters.</li>

            </ul>
            <div dir="ltr">
              <p>Example:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"filterConditions": [
   {
   "field": "FirstName",
   "operator": "LIKE",
   "value": "Chris%" 
   }
 ]</code></pre>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Operator" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e67 ">IN</td>

          <td data-label="Comment" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e70 ">
            <p dir="ltr">Filter condition is true if the value in the field equals any one of the values
              in the specified list. You can specify a quoted or non-quoted list
              of values. If the list is quoted, set <code>isQuoted</code> to true.</p>
            <div dir="ltr">
              <p>Example:
              </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"filterConditions": [
   {
   "field": "StageName",
   "operator": "IN",
   "value": ["Closed Won", "Closed Lost"] 
   }
]</code></pre>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Operator" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e67 ">NOT IN</td>

          <td data-label="Comment" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e70 ">
            <p dir="ltr">Filter condition is true if the value in the field does not equal any of the
              values in the specified list. </p>
            <div dir="ltr">
              <p>Example:
              </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"filterConditions": [
   {
   "field": "BillingState",
   "operator": "NOT IN",
   "value": ["California", "New York"] 
   }
]</code></pre>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Operator" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e67 ">INCLUDES</td>

          <td data-label="Comment" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e70 ">
            <p dir="ltr">For picklist or multi-select picklist fields only. Filter condition is true if
              the value in the picklist field includes the specified value.</p>
            <div dir="ltr">
              <p>Example:
              </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"filterConditions": [
   {
   "field": "BillingState",
   "operator": "INCLUDES",
   "value": ["California"] 
   }
]</code></pre>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Operator" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e67 ">EXCLUDES</td>

          <td data-label="Comment" class="slds-cell-wrap" style="vertical-align:top;" headers="d87047e70 ">
            <p dir="ltr">For picklist or multi-select picklist fields only. Filter
              condition is true if the value in the picklist field excludes the specified
              value.</p>
            <div dir="ltr">
              <p>Example:
              </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"filterConditions": [
   {
   "field": "BillingState",
   "operator": "EXCLUDES",
   "value": ["California", "New York"] 
   }
]</code></pre>
            </div>
          </td>

        </tr>
      </tbody>
    </table>

Let’s look at a few examples of structured filters.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example Let’s look at an example with a basic structured filter. To perform pipeline analysis on opportunities in fiscal quarter 2 of fiscal year 2015, you create this dataflow definition file to create the relevant dataset.

```
{
   "Extract_Filtered_Opportunities": {        
      "action": "sfdcDigest",        
      "parameters": {            
         "object": "Opportunity",
         "fields": [                
            { "name": "Id" },                
            { "name": "Name" }, 
            { "name": "AccountId" },               
            { "name": "Amount" },                
            { "name": "StageName" },                
            { "name": "CloseDate" },                
            { "name": "OwnerId" },
            { "name": "FiscalYear" },
            { "name": "FiscalQuarter" },
            { "name": "SystemModstamp" }            
         ],
         "filterConditions": [
               {
                  "field": "FiscalYear",
                  "operator": "=",
                  "value": "2015"
               },
               {
                  "field": "FiscalQuarter",
                  "operator": "=",
                  "value": "2"
               }
         ]
      }    
   },    
   "Register_Opportunities_Dataset": {        
      "action": "sfdcRegister",        
      "parameters": {            
         "alias": "Opportunities_2015Q2",            
         "name": "Opportunities_2015Q2",            
         "source": "Extract_Filtered_Opportunities"        
      }
   } 
}
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note If you do not specify a logical operator for multiple filter conditions—as is the case in this example—CRM Analytics applies AND between the conditions.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example Let's look at an example of a structured filter with a logical operator. To help forecast expected revenue, you create this dataflow to view all opportunities that have either closed or have greater than 90% probability of closing.

```
{
   "Extract_Opportunities": {        
      "action": "sfdcDigest",        
      "parameters": {            
         "object": "Opportunity",
         "fields": [                
            { "name": "Id" },                
            { "name": "Name" }, 
            { "name": "AccountId" },               
            { "name": "Amount" },                
            { "name": "StageName" },                
            { "name": "CloseDate" },                
            { "name": "OwnerId" },
            { "name": "Probability" },
            { "name": "FiscalYear" },
            { "name": "FiscalQuarter" }          
         ],
         "filterConditions": [
            {
               "operator": "OR",
               "conditions": [
                  {
                     "field": "StageName",
                     "operator": "=",
                     "value": "Closed Won"
                  },
                  {
                     "field": "Probability",
                     "operator": ">=",
                     "value": "90"
                  }
               ]
            }
         ]
      }    
   },    
   "Register_Opportunities_Dataset": {        
      "action": "sfdcRegister",        
      "parameters": {            
         "alias": "OpportunitiesExpectedToWin",            
         "name": "OpportunitiesExpectedToWin",            
         "source": "Extract_Opportunities"        
      }
   } 
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example Finally, let's look at an example of a structured filter with nested logical operators. You create this dataflow to view all opportunities that closed in the current fiscal quarter and are owned by either one of your two direct reports.

```
{
    "Extract_Opportunities": {
        "action": "sfdcDigest",
        "parameters": {
            "object": "Opportunity",
            "fields": [
                { "name": "Id" },
                { "name": "Name" },
                { "name": "AccountId" },
                { "name": "Amount" },
                { "name": "StageName" },
                { "name": "CloseDate" },
                { "name": "OwnerId" },
                { "name": "FiscalYear" },
                { "name": "FiscalQuarter" }
            ],
            "filterConditions": [
                {
                    "operator": "AND",
                    "conditions": [
                        {
                            "field": "CloseDate",
                            "operator": "=",
                            "value": "THIS_FISCAL_QUARTER",
                            "isQuoted": false
                        },
                        {
                            "operator": "OR",
                            "conditions": [
                                {
                                    "field": "OwnerId",
                                    "operator": "=",
                                    "value": "0056A0000020jzDQAQ"
                                },
                                {
                                    "field": "OwnerId",
                                    "operator": "=",
                                    "value": "0056A0000020jzGQAQ"
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    },
    "Register_Opportunities_Dataset": {
        "action": "sfdcRegister",
        "parameters": {
            "alias": "DirectReport_Opportunities",
            "name": "DirectReport_Opportunities",
            "source": "Extract_Opportunities"
        }
    }
}
```