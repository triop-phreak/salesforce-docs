---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 218b992ec84168404e3c4e9531c508a4ddf5eb2770f269181fc3ae58beef484d
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-industriespersonalizedfinance/apex-industriespersonalizedfinance-fscpersonalizedfinanceutil-call.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-industriespersonalizedfinance-fscpersonalizedfinanceutil-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84461c1dd575561e37715d1fb6a7ed1732c0f416b47e5ffb3755833194bf0d0f
products:
  - Financial Services
---

# `call(action, args)`

This method calls one of the available `FSCPersonalizedFinanceUtil` actions and passes arguments to that action.

## Signature

`public Object call(String action, Map<String, Object> args)`

## Parameters

### action

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

The action to call. The only action is getIncomeExpenseCategories.

-   _getIncomeExpenseCategories_ — Retrieves categorized income or expenses to populate the Income or Expenses pie chart in the Cash Flow FlexCard.

### args

Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

The arguments passed to the corresponding action. All actions require input, output, and options arguments, but these arguments can be empty if the action doesn’t use them. Values listed here are for the input argument.

-   _getIncomeExpenseCategories_ — Accepts an Option argument, set to Income or Expense, followed by an Income or Expense list, as in the following examples. This Option argument is different from the standard options argument, which is empty for this action.

Income example:


```nolang
{
  "Option": "Income",
  "Income": [
    {
      "FinancialAccountName__c": "Simon Checking",
      "PartyId__c": "001SB000003ECqnYAG",
      "PartyName__c": "Simon Maurice",
      "TransactionCategory__c": "Salary",
      "TotalDepositsByCategory__c": 5000,
      "FinancialAccountId__c": "a0USB0000005xYv2AI"
    },
    {
      "FinancialAccountName__c": "Simon Checking",
      "PartyId__c": "001SB000003ECqnYAG",
      "PartyName__c": "Simon Maurice",
      "TransactionCategory__c": "Salary",
      "TotalDepositsByCategory__c": 5000,
      "FinancialAccountId__c": "a0USB0000005xYv2AI"
    },
    {
      "FinancialAccountName__c": "Simon Checking",
      "PartyId__c": "001SB000003ECqnYAG",
      "PartyName__c": "Simon Maurice",
      "TransactionCategory__c": "Bonus",
      "TotalDepositsByCategory__c": 5000,
      "FinancialAccountId__c": "a0USB0000005xYv2AI"
    }
  ]
}
```

Expenses example:


```nolang
{
  "Option": "Expenses",
  "Income": [
    {
      "FinancialAccountName__c": "Simon Checking",
      "PartyId__c": "001SB000003ECqnYAG",
      "PartyName__c": "Simon Maurice",
      "TransactionCategory__c": "Car Payment",
      "TotalExpensesByCategory__c": 10000,
      "FinancialAccountId__c": "a0USB0000005xYv2AI"
    }
  ]
}
```

## Return Value

Type: Map\<String, Object>

The return values of the corresponding action, returned in the output argument.

-   _getIncomeExpenseCategories_ — Returns total income or expenses under the TotalAmount key and categorized amounts and percentages under the Data key, as in the following example. If there are more than five categories, the sixth and subsequent categories are grouped.


```nolang
{
  "TotalAmount": 15000,
  "Data": [
    {
      "Amount": 10000,
      "Category": "Salary  $10000 (67%)"
    },
    {
      "Amount": 5000,
      "Category": "Bonus  $5000 (33%)"
    }
  ]
}
```

## Usage

To use this method in an Integration Procedure, specify the class in the Remote Class property, the action in the Remote Method property, and the arguments in the Additional Input property.

