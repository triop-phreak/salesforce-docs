---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d4410bea4140dd039bc94ed7c1df29f265115a817cbd5d61765ce355080d0a1
title: About the Apex Debugging Log File
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-about-the-apex-debugging-log-file.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-about-the-apex-debugging-log-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed8cb477c8923b9735a5a11cf81e0b2fb08bdc6d7d137b45429c8604b55dcb8f
products:
  - Revenue Cloud
---

# About the Apex Debugging Log File

The Apex debugging log file contains three sections: RLM_CONFIGURATOR_BEGIN, RLM_CONFIGURATOR_STATS, and RLM_CONFIGURATOR_END.

## RLM_CONFIGURATOR_BEGIN

JSON representation of the request payload to ExecuteConstraintsRESTService.


```nolang
"contextProperties" : { },
"rootLineItems" : [ {
  "attributes" : { },
  "properties" : {  },
  "ruleActions" : null,
  "attributeDomains" : { },
  "portDomainsToHide" : { },
  "lineItems" : [ {} ]
} ],
"orgId" : "00Dxx0000006H2F"
}
```

## RLM_CONFIGURATOR_STATS

Key statistics of the request execution by the constraint engine, as in this example.


```nolang
"rootId" : "0QLxx0000004D1uGAE",  //Root ID that is being configured
"Product" : "SFDC License",  //Root product name
"Total Execution Time" : "2ms",  //Total solver time
"Constraints Execution Stats" : "Distinct: 18 Total: 70",  //Number of distinct and total constraint satisfaction attempts
"Solving goal AndGoal([ConfigureComponentGoal(RootProduct RootProduct_0)]) took " : "2ms",  //Total solver time for the goal
"Configurator Stats" : "Total Time 2ms",  //Total time
"Number of Component" : "6",  //Number of components instantiated
"Number of Variables" : "42",  //Number of variables instantiated
"Number of Constraints" : "13",  //Number of constraints instantiated
"Number of Backtracks" : "0",  //Number of backtracks solver did for the last choice point
"Constraints Violation Stats" : "Distinct: 0 Total: 0",  //Distinct and total number of constraint violations followed by a list of top 10
"ChoicePoint Backtracking Stats" : "Distinct: 0 Total: 0"  // Distinct and total number of backtracked choice points followed by a list of top 10
}
```

## RLM_CONFIGURATOR_END

JSON representation of the response payload from ExecuteConstraintsRESTService.


```nolang
"id" : "0QLxx0000004D1uGAE",
"rootId" : null,
"parentId" : null,
"cfgStatus" : "User",
"name" : "RootProduct",
"relation" : null,
"source" : "SalesTransaction.SalesTransactionItem",
"qty" : 1,
"actionCode" : null,
"modelName" : "Support_instance_variable_in_CML",
"productId" : "01txx0000006iP2AAI",
"productRelatedComponentId" : null,
"attributes" : {},  "properties" : {},
"ruleActions" : [ {} ],   "attributeDomains" : {},  "portDomainsToHide" : {},
"lineItems" : [ {} ]
}
```

