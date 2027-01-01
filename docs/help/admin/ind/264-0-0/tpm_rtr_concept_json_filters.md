---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47315f5d6e34cba92f72e39a9dce20f7072c8e45006cf6a78bacb3996f7d4583
title: Properties of a Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_json_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_json_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d14fabd8d0033892c458e48d0062a3f70f70030bb0eb8102833f18783d65b71b
description: Define the properties of a filter to determine the capability of the filter.
products:
  - Consumer Goods
release: "264"
---
# Properties of a Filter

Define the properties of a filter to determine the capability of the filter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28751e68">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28751e71">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28751e74">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e68 ">accountsfids</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e71 ">Standard account filter</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e74 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"type":
"multiselect",
"name":
"accountsfids",
"label":
"Accounts",
"source":
"PlanAccounts"
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e68 ">productsfids</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e71 ">Standard product filter</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e74 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"type":
"multiselect",
"label":
"Categories",
"level": "category",
"name":
"productsfids",
"source": "Products"
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e68 ">productlevel</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e71 ">Standard product level filter. This filter derives the attributes shown or
              exported to an Excel sheet. If you use a product level
              productlevel"singleselect",filter on a report, then configure the report "name":for
              the most detailed level by maintaining "productlevel",all aggregation levels and
              using all productlevels in the report layout.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e74 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"
type":
"singleselect",
"name":
"productlevel",
"label":
"Product Level",
"source":
"ProductDimension"
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e68 ">kpigroup</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e71 ">Standard KPI group filter</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e74 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"type": "singleselect",
"name": "kpigroup",
"label": "Measure
group",
"source": "KPIGroup"
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e68 ">subaccountsfids</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e71 ">Standard subaccount filter</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e74 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"
type":
"subaccount",
"name":
"subaccountsfids",
"label":
"Sub Accounts",
"accountfilter":
"accountsfids",
"source":
"SubAccounts"
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e68 ">promo_templatesfid</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e71 ">Standard promotion template filter. You can use this filter only for
              AccountMonthlyMeasures and promo_templatesfid"multiselect",AccountWeeklyMeasures
              datasources. This "label": "Promotionfilter also calls an apex remote action and
              therefore can be customized.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e74 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"type":
"multiselect",
"label": "Promotion
Template",
"name":
"promo_templatesfid",
"source":
"PromotionTemplate"
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e68 ">promo_phase</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e71 ">Standard promotion phase filter. You can use this filter only for
              AccountMonthlyMeasures andpromo_phase"label": "Promotion
              Phase",AccountWeeklyMeasures data sources. This "name": "promo_phase",filter also
              calls an apex remote action and therefore can be customized.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e74 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"type": "multiselect",
"label": "Promotion Phase",
"name": "promo_phase",
"source":
"PromotionPhase"
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e68 ">periodyear</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e71 ">Standard period year filter. You can’t use this filter with weekly data
              sources.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e74 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"
label":
"Period",
"source":
"PeriodYear",
"name":
"periodyear",
"type":
"singleselect"
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e68 ">periodmonth</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e71 ">Standard period month filter</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e74 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"label": "Period",
"type":
"periodmonth",
"name": "periodmonth"
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e68 ">periodweek</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e71 ">Standard period week filter</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e74 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"label": "Period",
"type": "periodweek",
"name": "periodweek"
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e68 ">promo_timeframe</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e71 ">
              <p>By default, promotions are considered in real-time reports if their start date
                falls within the selected reporting time range. promo_timeframe"name":
                "promo_timeframe",However, promotions starting before the "label": "Promotion Time
                selected time frame or extending beyond Frame",it aren’t considered. Use this filter
                to allow "values": [the user to select Overlapping or Including as the product time
                frame. </p>
              <p>With Overlapping selected, promotions that start before the selected time
                frame are {“label”: “Default”“value”: “default”},{considered. For example, a
                promotion that “label”:begins on December 27, 2022, and “Overlapping”continues
                into mid-January 2023 is also “value”:included.</p>
              <p style="margin-bottom:0;">With the Including option,
                promotions that start before the selected time frame and{“label”:
                “Including”extend beyond it are also included. For instance, a promotion that
                commences on “value”: “including”December 27, 2022 , and continues until
                mid-January 2024 is also included.</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e74 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"type": "singleselect",
"name": "promo_timeframe",
"label": "Promotion Time Frame",
"values": [
    {
        "label": "Default"
        "value": "default"
    },
    {
        "label": "Overlapping"
        "value": "overlapping"
    },
    {
        "label": "Including"
        "value": "including"
    }
           ]
}</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

To filter data based on attributes of promotion, use any attribute from the promotion dimension as a filter. To use an attribute from promotion dimension, maintain the attribute in promotion dimension with its attribute name and label. Here’s an example of promotion dimension.

```
[
{
"sortenum": [
"initial",
"Planning",
"Commited",
"Canceled"
],
"fielddb$label": "phase",
"fieldsf$label": "ACCL__Phase__c",
"fielddb": "phase",
"fieldsf": "ACCL__Phase__c",
"name": "phase"
},
{
"fielddb$label": "Slogan",
"fieldsf$label": "ACCL__Slogan__c",
"fielddb": "phase",
"fieldsf": "ACCL__Slogan__c",
"name": "slogan"
},
{
"fieldsf$label": "ACCL__Promotion_Template__r.ACCL__Description__c",
"fieldsf": "ACCL__Promotion_Template__r.Id",
"name": "type"
},
{
"fieldsf$label": "ACCL__Promotion_Template__r.ACCL__Product_Definition_Level__c",
"fieldsf": "ACCL__Promotion_Template__r.ACCL__Product_Definition_Level__c",
"name": "productdeflevel"
},
{
"fieldsf$label": "ACCL__Date_From__c",
"fieldsf": "ACCL__Date_From__c",
"name": "datefrom"
},
{"fieldsf$label": "ACCL__Date_Thru__c",
"fieldsf": "ACCL__Date_Thru__c",
"name": "datethru"
},
{
"fieldsf$label": "ACCL__Delivery_Date_From__c",
"fieldsf": "ACCL__Delivery_Date_From__c",
"name": "instoredatefrom"
},
{
"fieldsf$label": "ACCL__Delivery_Date_Thru__c",
"fieldsf": "ACCL__Delivery_Date_Thru__c",
"name": "instoredatethru"
},
{
"fieldsf": "ACCL__Count_Tactics__c",
"fieldsf$label": "ACCL__Count_Tactics__c",
"name": "tacticcount"
},
{
"fieldsf": "ACCL__Is_Frozen__c",
"fieldsf$label": "ACCL__Is_Frozen__c",
"name": "isFrozen"
},
{
"fieldsf": "Id",
"fieldsf$label": "Name",
"name": "id"
}
]
```

Here’s an example of a filter configuration to add a product definition level filter where products are maintained at promotion or tactic level.

```
{
"type": "singleselect",
"name": "promo_s_productdeflevel",
"label": "ProductDefinitionLevel",
"values": [
{
"label": "Promotion",
"value": "Promotion"
},
{
"label": "Tactic",
"value": "Tactic"
}
]
}
```

To add custom filters to a report that uses promotion dimension, create a filter by using the syntax:<prefix>\_<valuetype>\_<promodimensionmetaattributename>. Always use promo as the prefix. For promotion dimension attribute name, use the name of the promotion dimension. For value type, enter the type of the value, such as string.

   
| Type | Value Type | promotiondimensionmeta attribute name | Filter Name |
| --- | --- | --- | --- |
| singleselect | String | productdeflevel | promo\_s\_productdeflevel |
| singleselect | Number | threshold | promo\_n\_threshold |
| singleselect | Boolean | frozen | promo\_b\_frozen |
| multiselect | Any type | productdeflevel | promo\_a\_productdeflevel |

## FilterType

Here are the types of filters.

- singleselect: Use to restrict selection to only one value. Always provide a source with a set of values.
- multiselect: Use to allow selecting multiple values from a list. Always provide a source with a set of values.
- periodmonth: Use to specify the time frame in months as a filter.
- periodweek: Use to specify the time frame in weeks as a filter.
- hidden: To hide a filter in the UI. The value of this filter is always the defined default value.
- fixed: Use to add a filter that is visible on the UI but can’t be edited. The value of the filter is always the defined default value.
- subaccount: Use to show subaccounts based on the selected accounts.

## FilterDefaultValue

The default value of a filter depends on the type of filter.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Default values">
        <caption>Default values</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28751e426">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28751e429">Default Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28751e432">Format</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d28751e426 ">subaccount, multiselect, hidden, and fixed</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e429 ">&lt;&lt;ALL_ VALUES&gt;&gt;: All available values are selected</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e432 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"
defaultValue":
"&lt;&lt;ALL_VALUES&gt;&gt;"
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e429 ">&lt;&lt;FIRST_ VALUE&gt;&gt;: Only the first value is selected</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e432 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
{"
defaultValue": "&lt;&lt;FIRST_VALUE&gt;&gt;"
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e429 ">&lt;&lt;MIDDLE_ VALUE&gt;&gt;: Only the middle value is selected</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e432 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"
defaultValue": "&lt;&lt;MIDDLE_VALUE&gt;&gt;"
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e429 ">&lt;&lt;LAST_ VALUE&gt;&gt;: Only the last value is selected</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e432 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"defaultValue": "&lt;&lt;LAST_VALUE&gt;&gt;"
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e429 ">Array of values: The value of the array is selected</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e432 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e426 ">singleselect</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e429 ">&lt;&lt;FIRST_ VALUE&gt;&gt;: Only the first value is selected</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e432 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"
defaultValue": "&lt;&lt;FIRST_VALUE&gt;&gt;"
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e426 ">periodmonth or periodweek</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e429 ">
              <p>Define the default value of period filters by using a JSON with these attributes:</p>
              <ul>
                <li>year: Define as an integer or as a string in the format: &lt;&lt;CURRENT_
                  YEAR&gt;&gt;. By default, the year attribute is set to the current year.</li>
                <li>start: Define as an integer (for example, January = 0, December = 11) or as a
                  string in the format: &lt;&lt;CURRENT_ MONTH&gt;&gt;. By default, the month
                  attribute is set to the current month.</li>
                <li>total: An integer that determines the total number of weeks or months used for
                  data retrieval. The system generates a dynamic value depending on the
                  input.</li>
              </ul>
            </td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d28751e432 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"
defaultValue": {
"year":
"&lt;&lt;CURRENT_YEAR&gt;&gt;",
"start":
"&lt;&lt;CURRENT_MONTH&gt;&gt;",
"total" : 18
}}</code></pre>
              <p>or</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"
defaultValue": {
"year": 2019,
"start": 0,
"total" : 18
}}</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## FilterValues

Values for the selected filter types. The values include these attributes:

- label: The name of the filter value that’s shown.
- value: The possible values for the filter.
- accountsfld: Details of the main account of the subaccount that’s added as the filter. This field is mandatory only when the filter type is subaccount.

## ValuesProvider

Represents the metadata required to request the filter values from an Apex class for select and multiselect filters. The metadata includes these attributes.

- class: The APEX class that calls filter values.
- method: The method that is passed to the Apex callable class on the action parameter. The default value is an empty string.
- params: The JSON object that is passed as parameters to the Apex callable class. The default value is an empty object.
- cacheable: Indicates whether the data of an APEX call must be cached. Use this setting to achieve better performance when you’re using data that doesn’t change often. The default value is false.
- labelField: Determines the returned objects to be used as a label for filter values. The default value is label.
- valueField: Determines the returned objects to be used as the value for the filter values. The default value is value.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note For the class, labelField, and valueField attributes, use the <<NS\_\_>> token in the string to dynamically resolve the cgcloud namespace. For example, a class attribute can be <<NS\_\_>>TestClass CGCL\_\_TestClass, and labelField and valueField attributes can be <<NS\_\_>>Field1\_\_c CGCloud\_\_Field1\_\_c.

## ValuesSource

Describes the built-in possible sources for filter values. For example, if the source is categories, then the available product categories are shown in the filter. To use a custom APEX class, set the source attribute to the name of the APEX class that you want to use:

```
{"
name": "accountids",
"type": "multiselect",
"required": true,
"label": "Customers",
"source": "myCustomAPEXClass",
}
```

Use sources of filters together with the filter names that they’re linked to. For example, if the source is defined as subaccounts, use only the filters that are linked to the subaccounts. The possible value sources are:

- PlanAccounts: Generates values with all the accounts that you have access to.
- SubAccounts: Generates the subaccounts filter values for a subaccount filter based on
- Categories: Generates values with all the product categories that you have access to.
- Products: Generates values with all the products of the specified level that you have access to.
- KPIs: Generates values with all the KPIs that are included in a report.
- KPIGroup: Generates values with all the KPI groups that are included in a report.
- ProductDimension: Generates values with all the product dimensions that are included in
- TimeDimension: Generates values with all the time dimensions that are included in a report.
- PeriodYear: Generates five values until the current year.

## accountfilter

Here’s an example for an account filter:

```

{"
type": "singleselect",
"name": "accountsfids",
"label": "Accounts",
"source": "PlanAccounts"
}
```