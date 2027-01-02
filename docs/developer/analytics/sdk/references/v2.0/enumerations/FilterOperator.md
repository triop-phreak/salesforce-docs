---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d143368310b32fa3954066d046b1b52b2a2027023764fbd4a9d2826f617e483
title: "Enumeration: FilterOperator"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/enumerations/FilterOperator.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/FilterOperator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c69e370441569586b6d77dbbcebcc3a48c2bf06b89286f9f5535d3892609568
products:
  - Tableau Next
---
# Enumeration: FilterOperator

Enum representing the filter operators for selecting specific data for component insights.
Only data that meets the filter operator criteria is returned.

## Usage

```javascript
//JavaScript
// Importing required modules and libraries from the Tableau Next Embedding SDK
import {
initializeAnalyticsSdk,
AnalyticsDashboard,
UnifiedFilterOperator} from '@salesforce/analytics-embedding-sdk';

await initializeAnalyticsSdk({                  //Configuration object for initializing the Tableau Next Embedding SDK
    authCredential: "<%- auth-credential %>",					//The frontdoor URL required for authentication
    orgUrl: '<%- org-url %>'                    //The Salesforce org URL that hosts the Analytics component to embed.
});

const analyticsDashboard = new AnalyticsDashboard({
    parentIdOrElement: '<%- parent-element %>',   		//The parent ID or element to render the component in
    idOrApiName: '<%- dashboard-id-or-api-name %>'});    //The ID or API name of the component to embed

analyticsDashboard.filters = {
    fieldName: '<%- field-api-name %>',                        //Api name of the filter field
    operator: UnifiedFilterOperator.<%filter-operator %>,
    values: [<%- value %>],                                    //The value of the field on which the component is to be filtered based on the operator <%filter-operator %>
    dataSource: '<%- datasource-api-name %>'
};

analyticsDashboard.render();                            //Renders the dashboard in the parent HTML element
```

```typescript
//TypeScript
// Importing required modules and libraries from the Tableau Next Embedding SDK
import {
      AnalyticsDashboard,
      initializeAnalyticsSdk,
      FilterOperator,
      type DashboardProps,
      type AnalyticsSdkConfig
} from '@salesforce/analytics-embedding-sdk';

const config: AnalyticsSdkConfig = {					//Configuration object for initializing the Tableau Next Embedding SDK
 authCredential: "<%- auth-credential %>",					//The frontdoor URL required for authentication
 orgUrl: "<%- org-url %>"							//The Salesforce org URL that hosts the Analytics component to embed.
};
await initializeAnalyticsSdk(config);				//Initializes the Tableau Next Embedding SDK with the provided configuration and returns a promise that resolves on successful initialization.

const dashboardProps: DashboardProps = {				//Defines the properties required for configuring a dashboard component.
     parentIdOrElement: '<%- parent-element %>',   	//The parent ID or element to render the component in
     idOrApiName: '<%- dashboard-id-or-api-name %>'   //The ID or API name of the component to embed
};

const analyticsDashboard: AnalyticsDashboard = new AnalyticsDashboard(dashboardProps);    //A web component for embedding an analytics dashboard

analyticsDashboard.filters = [						//Sets filter property of the dashboard component to apply a filter on the embedded dashboard
   {
        dataSource: '<%- datasource-api-name %>',			//The Semantic Model API name of the field to be filtered
        fieldName: '<%- semantic-model-api-name %>.<%- field-api-name %>',	//Api name of the Semantic Model that has the field and Api name of the filter field
        values: ['<%- value %>'],											//The value of the field on which the component is to be filtered based on the operator <%filter-operator %>
        operator: FilterOperator.<%filter-operator %>
    }
];

analyticsDashboard.render();     //Renders the dashboard in the parent HTML element
```

NOTE: For Metric, current behavior: Equals gets translated to In and DoesNotEquals gets translated to NotIn operator.

## Enumeration Members

### Between

> **Between**: `"Between"`

---

### Contains

> **Contains**: `"Contains"`

---

### ContainsIgnoreCase

> **ContainsIgnoreCase**: `"ContainsIgnoreCase"`

---

### CurrentFiscalQuarter

> **CurrentFiscalQuarter**: `"CurrentFiscalQuarter"`

---

### CurrentFiscalQuarterToDate

> **CurrentFiscalQuarterToDate**: `"CurrentFiscalQuarterToDate"`

---

### CurrentFiscalYear

> **CurrentFiscalYear**: `"CurrentFiscalYear"`

---

### CurrentFiscalYearToDate

> **CurrentFiscalYearToDate**: `"CurrentFiscalYearToDate"`

---

### CurrentMonth

> **CurrentMonth**: `"CurrentMonth"`

---

### CurrentMonthToDate

> **CurrentMonthToDate**: `"CurrentMonthToDate"`

---

### CurrentQuarter

> **CurrentQuarter**: `"CurrentQuarter"`

---

### CurrentQuarterToDate

> **CurrentQuarterToDate**: `"CurrentQuarterToDate"`

---

### CurrentWeek

> **CurrentWeek**: `"CurrentWeek"`

---

### CurrentYear

> **CurrentYear**: `"CurrentYear"`

---

### CurrentYearToDate

> **CurrentYearToDate**: `"CurrentYearToDate"`

---

### DoesNotEndWith

> **DoesNotEndWith**: `"DoesNotEndWith"`

---

### DoesNotEndWithIgnoreCase

> **DoesNotEndWithIgnoreCase**: `"DoesNotEndWithIgnoreCase"`

---

### DoesNotEquals

> **DoesNotEquals**: `"DoesNotEquals"`

---

### DoesNotEqualsIgnoreCase

> **DoesNotEqualsIgnoreCase**: `"DoesNotEqualsIgnoreCase"`

---

### DoesNotStartWith

> **DoesNotStartWith**: `"DoesNotStartWith"`

---

### DoesNotStartWithIgnoreCase

> **DoesNotStartWithIgnoreCase**: `"DoesNotStartWithIgnoreCase"`

---

### EndsWith

> **EndsWith**: `"EndsWith"`

---

### EndsWithIgnoreCase

> **EndsWithIgnoreCase**: `"EndsWithIgnoreCase"`

---

### Equals

> **Equals**: `"Equals"`

---

### EqualsIgnoreCase

> **EqualsIgnoreCase**: `"EqualsIgnoreCase"`

---

### GreaterThan

> **GreaterThan**: `"GreaterThan"`

---

### GreaterThanOrEqualTo

> **GreaterThanOrEqualTo**: `"GreaterThanOrEqualTo"`

---

### In

> **In**: `"In"`

---

### IsEmpty

> **IsEmpty**: `"IsEmpty"`

---

### IsNotEmpty

> **IsNotEmpty**: `"IsNotEmpty"`

---

### IsNotNull

> **IsNotNull**: `"IsNotNull"`

---

### IsNull

> **IsNull**: `"IsNull"`

---

### LastNDays

> **LastNDays**: `"LastNDays"`

---

### LessThan

> **LessThan**: `"LessThan"`

---

### LessThanOrEqualTo

> **LessThanOrEqualTo**: `"LessThanOrEqualTo"`

---

### NextFiscalQuarter

> **NextFiscalQuarter**: `"NextFiscalQuarter"`

---

### NextFiscalYear

> **NextFiscalYear**: `"NextFiscalYear"`

---

### NextMonth

> **NextMonth**: `"NextMonth"`

---

### NextNDays

> **NextNDays**: `"NextNDays"`

---

### NextQuarter

> **NextQuarter**: `"NextQuarter"`

---

### NextWeek

> **NextWeek**: `"NextWeek"`

---

### NextYear

> **NextYear**: `"NextYear"`

---

### NotContains

> **NotContains**: `"NotContains"`

---

### NotContainsIgnoreCase

> **NotContainsIgnoreCase**: `"NotContainsIgnoreCase"`

---

### NotIn

> **NotIn**: `"NotIn"`

---

### NotInValues

> **NotInValues**: `"NotInValues"`

---

### PreviousFiscalQuarter

> **PreviousFiscalQuarter**: `"PreviousFiscalQuarter"`

---

### PreviousFiscalQuarterToDate

> **PreviousFiscalQuarterToDate**: `"PreviousFiscalQuarterToDate"`

---

### PreviousFiscalYear

> **PreviousFiscalYear**: `"PreviousFiscalYear"`

---

### PreviousFiscalYearToDate

> **PreviousFiscalYearToDate**: `"PreviousFiscalYearToDate"`

---

### PreviousMonth

> **PreviousMonth**: `"PreviousMonth"`

---

### PreviousMonthToDate

> **PreviousMonthToDate**: `"PreviousMonthToDate"`

---

### PreviousQuarter

> **PreviousQuarter**: `"PreviousQuarter"`

---

### PreviousQuarterToDate

> **PreviousQuarterToDate**: `"PreviousQuarterToDate"`

---

### PreviousWeek

> **PreviousWeek**: `"PreviousWeek"`

---

### PreviousYear

> **PreviousYear**: `"PreviousYear"`

---

### PreviousYearToDate

> **PreviousYearToDate**: `"PreviousYearToDate"`

---

### StartsWith

> **StartsWith**: `"StartsWith"`

---

### StartsWithIgnoreCase

> **StartsWithIgnoreCase**: `"StartsWithIgnoreCase"`

---

### Tomorrow

> **Tomorrow**: `"Tomorrow"`

---

### Values

> **Values**: `"Values"`

---

### Yesterday

> **Yesterday**: `"Yesterday"`
