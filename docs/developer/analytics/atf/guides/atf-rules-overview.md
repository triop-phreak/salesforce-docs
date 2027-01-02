---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 057b6541d1db98f574d5ee001e7eb474413fc4cf580cc6585ef2c83bdaf897e9
title: Work with App Template Framework Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/atf-rules-overview.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-rules-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e22bd250ee481a50c0ac830aa6a65069330fee951c38442c3091104f9c8ec56
products:
  - CRM Analytics
---
# Work with App Template Framework Rules

The App Template Framework uses a server-side transform engine powered by JSON rules to find and replace tokens in the asset JSON files with values from the template configuration process. The JSON rules are defined in files that describe both how an app gets created by the template and how a source app is converted to a template. The rules you create inform the transformation logic of the framework. They adapt the app assets for each subscriber org and tokenize hard-coded source app values. 

There are two types of rules files: `templateToApp.json` and `appToTemplate`. They use the same syntax but serve different purposes.

- `templateToApp` defines the rules that the template follows when creating an app. Rule examples include: 
    - Skipping objects an org doesn't use, so they're excluded from dashboards and data transformations. 
    - Replacing a chart label with the name of a field name selected in a wizard question. 
    - Applying customized account filters chosen in the wizard to dashboard assets.
- `appToTemplate` provides rules for converting an updated source app back to template form. After changing the source app, you update the template object with a PUT call to the App Framework REST API. For example, you can tokenize all asset files every time they are pulled out of the source app. You use app-to-template rules infrequently, because you're unlikely to update the source app often.

The rules file is referenced from [`template-info.json`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-info.md):

```json
"rules" : [
    { 
        "type" : "appToTemplate", 
        "file" : "app-to-template-rules.json"
    },
    { 
        "type" : "templateToApp", 
        "file" : "template-to-app-rules.json" 
    }
]
```

As a template developer, you create and maintain the `template-to-app-rules.json` file. 

Use the template builder to view and test your rules JSON files. For more information, see [Template Chains and Rules in the Template Builder](https://help.salesforce.com/s/articleView?id=analytics.tua_build_app_template_visualizer.htm)

## Rules Files Overview

Rules files can contain three sections: `rules`, `constants`, and `macros`.

- Rules: Where you define the rules used by the template for creating the app.
- Constants: Use constants to create shortcuts for longer expressions. Constants are similar to variables but aren't passed in or declared in the UI. They are referenced in the JSON files via the normal expression language `${Constants.<constantName>}`.
- Macros: Use rule macros to define repeatable, well-tested rule code units that you can call within the context of
any JSON transformation. Macros simplify the rule definition source and make it easier to maintain.

## Structuring and Organizing Rules

The `rules` section of `template-to-app-rules.json` defines the rules followed by the template.

This section is made up of three parts:

- `name`: Describes the rule. Use names that are descriptive and assist with future maintenance.
- `actions`: Designates a list of operations to perform. Each action specifies a type and a description, and defines
the JSON path to run on and the value to use.
- `appliesTo`: Determines the asset files to apply the rules to. Consists of a `name` and a `type`.
- `condition`: Optional. Specifies a condition for applying the rule. If the condition resolves to `true`, the rule is applied, if it resolves to `false`, the rule isn't applied.

You can divide rules into multiple files, which the framework executes in the order you list them in `template-info.json`. Be sure that a rule that runs first doesn’t refer to a constant referenced in a rule that runs later.

Here are a few guidelines to consider when working with multiple rules files:

- One rules file can contain all constants, another all actions.
- Split rules into multiple files when actions grow beyond about 500 lines. For example, divide them into one rules file for dashboards and another for data sources.
- If you have content to be used by many rules, include it in the first rules file to be executed.

Here is a simple `rules` example, a rule for changing the title text on a dashboard:

```json
{
    "name": "Update dashboard title",
    "appliesTo": [
        {
            "type": "dashboard",
            "name": "DashboardOne"
        }
    ],
    "actions": [
        {
            "action": "set",
            "description": "change the title text of the dashboard",
            "path": "$.state.widgets.title_text.parameters.text",
            "value": "${Variables.DashboardTitle}"
        }
    ]
}
```

To make rules more powerful, use functions. See [Use Functions in Rules](#use-functions-in-rules).

## Actions in Rules

Actions define the way rules change an app’s JSON files. Valid actions are:

- `delete`: Delete a node in the document.
- `put`: Add a node to an object.
- `set`: Set the value of an existing node in the document.
- `add`: Add an element to an array.
- `eval`: Evaluate a specified expression and assign results to a variable.
- `replace`: Search and replace a text string globally.

Each action has a path attribute, which is a JsonPath that points to a node in the JSON file. JsonPath is to JSON as XPath is to XML.

**note:** If a template is updated to change the `assetVersion`, it can impact the JsonPath. Always test the rules for app creation after a template update.

Actions can be conditionally applied to a JSON file. Apply a condition to a single action or to a group of actions.

## Use Functions in Rules

Functions make rules more powerful. For example, use functions to apply rules iteratively to arrays or to make rules conditional on the content of a string or an array. The framework supports `string`, `array`, `date`, and `json` functions as well as static `math` and `sfdc_fma` functions.

Use the `"Rules.CurrentNode"` property in conjunction with functions. It contains the last results of the JSON `path` argument supplied in the action of your rule.

Use the EL Expression Language to invoke custom functions with an expression. Functions can appear in the static text of an EL expression, for example:

```json
    "name" : "my name in lowercase is ${string:toLowerCase(Variables.myName)}",
```

Use functions to determine values at runtime. For example, set a boolean constant from the result of the `array:contains()` function:

```json
{
    "name": "IsItemPresentInArray",
    "value": "${array:contains(Variables.Items, 'Item1')}"
}
```

For function details, see:
- [`string` Functions](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-rules-string-functions.md)
- [`array` Functions](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-rules-array-functions.md)
- [`date` Functions](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-rules-date-functions.md)
- [`json` Functions](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-rules-json-functions.md)
- [`static` Functions](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-rules-static-functions.md)

## Use Constants in Rules

Use constants to create shortcuts for longer expressions and for values that are used more than once. 

For example, if you're creating a template that can work with or without product data, create a constant that stores if the subscriber org is using products.

```json
"constants": [
    {
        "name": "HasProduct",
        "value": "${Variables.Has_Product == 'Yes'}"
    }
]
```

Then, use the constant in a rule to decide whether the dashboard displays product data.

```json
"rules": [
    {
        "name": "Remove Product From Sales Operations Overview",
        "condition": "${!Constants.HasProduct}",
        "appliesTo": [
            {
                "type": "dashboard",
                "name": "Sales_Ops_Manager_Overview"
            }
        ],
        "actions": [
            {
                "action": "delete",
                "description": "Delete unused step",
                "path": "$.state.steps.product_dimension_dropdown"
            },
            {
                "action": "delete",
                "description": "Delete unused step",
                "path": "$.state.steps.Segment_Product"
            }
        ]
    }
]
```

## Use Macros in Rules 

Use a macro when a single rule executes repeatedly on different JSON node paths. Macros let you define that logic once and reuse it across rules and transformations, so you write and test it a single time. See [Macros in Rules](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-rules-macros.md) for macro syntax and examples.

## See Also

- [Get Started with the App Template Framework](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-get-started.md)
- [Template Chains and Rules in Template Builder](https://help.salesforce.com/s/articleView?id=analytics.tua_build_app_template_visualizer.htm)
- [`rules.json` Syntax](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-rules-json-syntax.md)
- [`rules.json` Attributes](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-rules-json-attributes.md)
