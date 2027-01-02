---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 708d5db343738f76a7ffc62350aa02733365c74bd48b66c5ba18b3d9e0a08360
title: "Enumeration: FilterOperator"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/enumerations/FilterOperator.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/FilterOperator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab329d182e4a52fd76816d0558d44e0a2205b739b961c24db6f68d21032f536e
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

//Configuration object for initializing the Tableau Next Embedding SDK
await initializeAnalyticsSdk({     
    //The frontdoor URL required for authentication             
    authCredential: "<%- auth-credential %>",		
    //The Salesforce org URL that hosts the Analytics component to embed.			
    orgUrl: '<%- org-url %>'                    
});

const analyticsDashboard = new AnalyticsDashboard({
    //The parent ID or element to render the component in
    parentIdOrElement: '<%- parent-element %>',   		
    //The ID or API name of the component to embed
    idOrApiName: '<%- dashboard-id-or-api-name %>'
});    

analyticsDashboard.filters = {
    //Api name of the filter field
    fieldName: '<%- field-api-name %>',                        
    operator: UnifiedFilterOperator.<%filter-operator %>,
    //The value of the field on which the component is to be filtered based on the operator <%filter-operator %>
    values: [<%- value %>],                                    
    dataSource: '<%- datasource-api-name %>'
};

//Renders the dashboard in the parent HTML element
analyticsDashboard.render();                            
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

//Configuration object for initializing the Tableau Next Embedding SDK
const config: AnalyticsSdkConfig = {		
    //The frontdoor URL required for authentication
    authCredential: "<%- auth-credential %>",	
    //The Salesforce org URL that hosts the Analytics component to embed.				
    orgUrl: "<%- org-url %>"							
};
//Initializes the Tableau Next Embedding SDK with the provided configuration and returns a promise that resolves on successful initialization.
await initializeAnalyticsSdk(config);				

//Defines the properties required for configuring a dashboard component.
const dashboardProps: DashboardProps = {	
    //The parent ID or element to render the component in
    parentIdOrElement: '<%- parent-element %>',   	
    //The ID or API name of the component to embed
    idOrApiName: '<%- dashboard-id-or-api-name %>'   
};

//A web component for embedding an analytics dashboard
const analyticsDashboard: AnalyticsDashboard = new AnalyticsDashboard(dashboardProps);    

//Sets filter property of the dashboard component to apply a filter on the embedded dashboard
analyticsDashboard.filters = [						
   {
        //The semantic data model API name of the field to be filtered
        dataSource: '<%- datasource-api-name %>',
        //Api name of the Semantic Model that has the field and Api name of the filter field			
        fieldName: '<%- semantic-model-api-name %>.<%- field-api-name %>',	
        //The value of the field on which the component is to be filtered based on the operator <%filter-operator %>
        values: ['<%- value %>'],											
        operator: FilterOperator.<%filter-operator %>
    }
];

//Renders the dashboard in the parent HTML element
analyticsDashboard.render();     
```

**note:** For Metric, current behavior: `Equals` is translated to `In` and `DoesNotEquals` is translated to `NotIn` operator.


## Enumeration Members

### Between

> **Between**: `"Between"`

***

### Contains

> **Contains**: `"Contains"`

***

### ContainsIgnoreCase

> **ContainsIgnoreCase**: `"ContainsIgnoreCase"`

***

### CurrentFiscalQuarter

> **CurrentFiscalQuarter**: `"CurrentFiscalQuarter"`

***

### CurrentFiscalQuarterToDate

> **CurrentFiscalQuarterToDate**: `"CurrentFiscalQuarterToDate"`

***

### CurrentFiscalYear

> **CurrentFiscalYear**: `"CurrentFiscalYear"`

***

### CurrentFiscalYearToDate

> **CurrentFiscalYearToDate**: `"CurrentFiscalYearToDate"`

***

### CurrentMonth

> **CurrentMonth**: `"CurrentMonth"`

***

### CurrentMonthToDate

> **CurrentMonthToDate**: `"CurrentMonthToDate"`

***

### CurrentQuarter

> **CurrentQuarter**: `"CurrentQuarter"`

***

### CurrentQuarterToDate

> **CurrentQuarterToDate**: `"CurrentQuarterToDate"`

***

### CurrentWeek

> **CurrentWeek**: `"CurrentWeek"`

***

### CurrentYear

> **CurrentYear**: `"CurrentYear"`

***

### CurrentYearToDate

> **CurrentYearToDate**: `"CurrentYearToDate"`

***

### DoesNotEndWith

> **DoesNotEndWith**: `"DoesNotEndWith"`

***

### DoesNotEndWithIgnoreCase

> **DoesNotEndWithIgnoreCase**: `"DoesNotEndWithIgnoreCase"`

***

### DoesNotEquals

> **DoesNotEquals**: `"DoesNotEquals"`

***

### DoesNotEqualsIgnoreCase

> **DoesNotEqualsIgnoreCase**: `"DoesNotEqualsIgnoreCase"`

***

### DoesNotStartWith

> **DoesNotStartWith**: `"DoesNotStartWith"`

***

### DoesNotStartWithIgnoreCase

> **DoesNotStartWithIgnoreCase**: `"DoesNotStartWithIgnoreCase"`

***

### EndsWith

> **EndsWith**: `"EndsWith"`

***

### EndsWithIgnoreCase

> **EndsWithIgnoreCase**: `"EndsWithIgnoreCase"`

***

### Equals

> **Equals**: `"Equals"`

***

### EqualsIgnoreCase

> **EqualsIgnoreCase**: `"EqualsIgnoreCase"`

***

### GreaterThan

> **GreaterThan**: `"GreaterThan"`

***

### GreaterThanOrEqualTo

> **GreaterThanOrEqualTo**: `"GreaterThanOrEqualTo"`

***

### In

> **In**: `"In"`

***

### IsEmpty

> **IsEmpty**: `"IsEmpty"`

***

### IsNotEmpty

> **IsNotEmpty**: `"IsNotEmpty"`

***

### IsNotNull

> **IsNotNull**: `"IsNotNull"`

***

### IsNull

> **IsNull**: `"IsNull"`

***

### LastNDays

> **LastNDays**: `"LastNDays"`

***

### LessThan

> **LessThan**: `"LessThan"`

***

### LessThanOrEqualTo

> **LessThanOrEqualTo**: `"LessThanOrEqualTo"`

***

### NextFiscalQuarter

> **NextFiscalQuarter**: `"NextFiscalQuarter"`

***

### NextFiscalYear

> **NextFiscalYear**: `"NextFiscalYear"`

***

### NextMonth

> **NextMonth**: `"NextMonth"`

***

### NextNDays

> **NextNDays**: `"NextNDays"`

***

### NextQuarter

> **NextQuarter**: `"NextQuarter"`

***

### NextWeek

> **NextWeek**: `"NextWeek"`

***

### NextYear

> **NextYear**: `"NextYear"`

***

### NotContains

> **NotContains**: `"NotContains"`

***

### NotContainsIgnoreCase

> **NotContainsIgnoreCase**: `"NotContainsIgnoreCase"`

***

### NotIn

> **NotIn**: `"NotIn"`

***

### NotInValues

> **NotInValues**: `"NotInValues"`

***

### PreviousFiscalQuarter

> **PreviousFiscalQuarter**: `"PreviousFiscalQuarter"`

***

### PreviousFiscalQuarterToDate

> **PreviousFiscalQuarterToDate**: `"PreviousFiscalQuarterToDate"`

***

### PreviousFiscalYear

> **PreviousFiscalYear**: `"PreviousFiscalYear"`

***

### PreviousFiscalYearToDate

> **PreviousFiscalYearToDate**: `"PreviousFiscalYearToDate"`

***

### PreviousMonth

> **PreviousMonth**: `"PreviousMonth"`

***

### PreviousMonthToDate

> **PreviousMonthToDate**: `"PreviousMonthToDate"`

***

### PreviousQuarter

> **PreviousQuarter**: `"PreviousQuarter"`

***

### PreviousQuarterToDate

> **PreviousQuarterToDate**: `"PreviousQuarterToDate"`

***

### PreviousWeek

> **PreviousWeek**: `"PreviousWeek"`

***

### PreviousYear

> **PreviousYear**: `"PreviousYear"`

***

### PreviousYearToDate

> **PreviousYearToDate**: `"PreviousYearToDate"`

***

### StartsWith

> **StartsWith**: `"StartsWith"`

***

### StartsWithIgnoreCase

> **StartsWithIgnoreCase**: `"StartsWithIgnoreCase"`

***

### Tomorrow

> **Tomorrow**: `"Tomorrow"`

***

### Values

> **Values**: `"Values"`

***

### Yesterday

> **Yesterday**: `"Yesterday"`
