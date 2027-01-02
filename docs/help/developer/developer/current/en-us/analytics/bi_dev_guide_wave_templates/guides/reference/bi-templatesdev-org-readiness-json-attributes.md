---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df193c383b50e0ff113baca599405a13c603807423dbb6b3cdaaf78c7f06a6ed
title: org-readiness.json Attributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_wave_templates/guides/reference/bi-templatesdev-org-readiness-json-attributes.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-org-readiness-json-attributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3cc295911fc5a54a4bcb95cda038b61cddaf1c5ecf60681312da9635256993bc
products:
  - CRM Analytics
---

# org-readiness.json Attributes

The `org-readiness.json` file attributes are:

## Org Readiness Attributes

| Attribute                                                  | Required | Description                                                                                             |
| ---------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------- |
| [`values`](#values-attributes)                             | No       | The variable values to use for readiness checks. Values provided by the API call override these values. |
| [`templateRequirements`](#templaterequirements-attributes) | Yes      | An array that defines the requirements for the template to validate successfully.                       |
| [`definition`](#definition-attributes)                     | Yes      | The requirement definitions used by the template requirements.                                          |

## values Attributes

Each entry must match a variable from the `variables.json` file, with a defined value to use for the readiness validation. `values` can contain 0 or more variables.

This example illustrates how to define values for different variable types.

```nolang
"values": {
  "booleanVar" : true,
  "stringVar" : "My string",
  "numericVar" : 10,
  "sobjectFieldVar" : {
    "sobjectName": "Opportunity",
    "fieldName": "StageName"
  }
}

```

## templateRequirements Attributes

An array of requirements to use for validating the template. A requirement uses a `definition` to evaluate at runtime. The optional `type`, `image`, `tags`, and `message` attributes define how the requirement results are displayed to end users.

| Attribute        | Required | Description                                                                                                                                                                                    |
| ---------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `expression`     | Yes      | The expression to evaluate for validation.                                                                                                                                                     |
| `type`           | No       | The readiness type of the requirement, which must match the `definition` type. In this context, it’s used by the UI for badging purposes.                                                      |
| `image`          | No       | An image that best represents the template requirement. The image can be a static resource or a standard CRM Analytics image.                                                                  |
| `successMessage` | No       | The message to display when the expression evaluates to `true`. EL expressions can be used to create dynamic messages.                                                                         |
| `failMessage`    | No       | The message to display when the expression evaluates to `false`. EL expressions can be used to create dynamic messages.                                                                        |
| `tags`           | No       | A collection of strings to use as categories to describe the template requirement. The tags are user-defined and are used to group multiple template requirements together into common themes. |

This example illustrates how to define requirements of different complexity.

```nolang
”templateRequirements” : [
  {
    "expression" : "${Readiness.numberOfAccounts > Variables.numericValue}",
    "type" : "SobjectRowCount",
    "image" : {
      "namespace" : "my_namespace",
      "name" : "accounts_required.jpg"
    },
    "successMessage" : "Your org contains enough accounts to proceed.",
    "failMessage" : "You only have ${Readiness.numberOfAccounts} accounts. You must have ${Variables.numericValue} or more accounts to proceed."
    "tags" : ["Accounts", "Cases"]
  },
  {
    "expression" : "${Readiness.numberOfCases > 5}",
    "failMessage" : "You must have 5 or more cases to proceed."
  }
]
```

## definition Attributes

Each entry defines a readiness check. There must be at least 1 `definition` that is used in the `templateRequirements`. The evaluated result of each definition is stored in the template context as `Readiness['<definition_name>']`.

These examples illustrate definitions for different requirement types.

The `OrgPreferenceCheck` validates one or more org preferences.

```nolang
"Example Org Readiness Check": {
  "type" : "OrgPreferenceCheck",
  "names" : [ "DashboardSavedViewEnabled" ]
}
```

```nolang
EL Expression: ${Readiness['Example Org Readiness Check'].DashboardSavedViewEnabled}
```

The `SobjectRowCount` performs a SOQL query to retrieve a row count for the specified sObject and optional filters. Both the `sobject` and `filter` attributes can contain EL expressions that are resolved at runtime. This example validates that there are a specific number of accounts with an annual revenue greater than the minimum value specified at runtime. This check is performed before app creation and the results are available for `templateReadiness`.

```nolang
"Count of Accounts Revenue" : {
  "type" : "SobjectRowCount",
  "sobject" : "Account",
  "filters" : [
    {
      "field" : "AnnualRevenue",
      "operator" : "GreaterThan",
      "value" : "${Variables.MinimumAnnualRevenue}"
    }
  ]
}
```

```nolang
EL Expression: ${Readiness['Count of Accounts Revenue'] >= 500}
```

The `OrgDatasetRowCount` performs a SQL query on an existing dataset to determine row count based on the dataset id or name and optional filters. This check can query datasets outside of the scope of the current or future app, which is useful for templates that have template dependencies on other apps. This check is performed before app creation and the results are available for `templateReadiness`.

```nolang
"Query Parent App Dataset" : {
  "type" : "OrgDatasetRowCount",
  "dataset" : "${Apps.parentTemplateApp.Datasets.quota.Id}",
  "filters" : [
    {
      "field" : "QuotaDollarValue",
      "operator" : "LessThan",
      "value" : "100000"
    }
  ]
}
```

```nolang
EL Expression: ${Readiness['Query Parent App Dataset'] >= 500}
```

The `AppDatasetRowCount` performs a SQL query on an existing dataset to determine row count based on the dataset id or name and optional filters. This check queries datasets that are created by the template. It validates if a dataset dependent asset, such as a dashboard or Einstein Discovery story can or should be created. This check is performed during app construction, after the datasets are created and recipes are run to populate the datasets. The results of this check can’t be referenced by `templateRequirements`, but they can be referenced by template asset conditions in `template-info.json`.

```nolang
"Query App Dataset" : {
  "type" : "AppDatasetRowCount",
  "dataset" : "${App.Datasets.quota.Id}",
  "filters" : [
    {
      "field" : "QuotaDollarValue",
      "operator" : "LessThan",
      "value" : "100000"
    }
  ]
}
```

```nolang
EL Expression: ${Readiness['Query App Dataset'] >= 500}
```

The `ApexCallout` performs a check using a custom Apex method in the template’s implementation of `WaveTemplateConfigurationModifier`. The method must be a non-static, global method with an arbitrary number of arguments. The method return value is also arbitrary or void and is place into the template context for reference in the `templateRequirements` or in rules processing.

```nolang
"Global Apex Method Readiness Check" : {
  "type" : "ApexCallout",
  "method" : "checkReadiness",
  "arguments" : {
    "booleanArg" : true
  }
}
```

```nolang
EL Expression: ${Readiness['Global Apex Method Readiness Check'] == true}
```

Example Apex method for the readiness check

```nolang
global Boolean checkReadiness(Boolean booleanArg) {
  if (booleanArg) {
    return true;
  }
  return false;
}
```

The `DataCloudRowCount` performs a SQL query on an existing Data 360 object, DLO, DMO, or Calculated Insight, to determine row count based on the object name or id and optional filters. This check can query Data 360 objects outside of the scope of the current or future app. This check is for templates that have dependencies on the existence and status of specific Data 360 objects. This check is performed before app creation and the results are available for `templateReadiness`.

```nolang
"Row Count of DMO" : {
  "type" : "DataCloudRowCount",
  "object" : "ssot__Account__dlm",
  "filters" : [
    {
      "field" : "Id__c",
      "operator" : "In",
      "value" : ["001RO00004KkxxLxxx", "001RO00004KkxxMxxx"]
    }
  ]
}
```

```nolang
EL Expression: ${Readiness['Row Count of DMO'] >= 0}
```

**See Also**

- [Edit org-readiness.json](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/concept/bi-templatesdev-edit-org-readiness-json.md)
