---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c324c485a0cbe2dbc553ad8e3c9d47f8b187fd6886d63ab113811241676bd679
title: Omniscript Element Property Set Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-responses-os-element-property-set-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-os-element-property-set-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e08721cb8e9b310e457c69b6f1b5ffce71a5902a248277b858aeb62e5def40c
products:
  - Industry Solutions
---

# Omniscript Element Property Set Output

Output representation of the property set configuration of the Omniscript elements.

## JSON Example



```nolang
     "PropertySetConfig": {
            "label": "Can you provide more details about the transaction",
            "defaultValue": null,
            "help": false,
            "helpText": "",
            "show": null,
            "conditionType": "Hide if False"
          }
```

## Properties

| Property Name   | Type                        | Description                                                                                                        | Filter Group and Version | Available Version |
| --------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `checkLabel`    | String                      | Label of the Omniscript element from the property set configuration.                                               | Small, 60.0              | 60.0              |
| `conditionType` | String                      | Condition type of the Omniscript element from the property set configuration.                                      | Small, 60.0              | 60.0              |
| `dataType`      | String                      | Data type of the formula for the Omniscript element from the property set configuration.                           | Small, 60.0              | 60.0              |
| `dateFormat`    | String                      | Date format of the Omniscript element from the property set configuration.                                         | Small, 60.0              | 60.0              |
| `expression`    | String                      | Formula expression of the Omniscript element from the property set configuration.                                  | Small, 60.0              | 60.0              |
| `help`          | String                      | Help details of the Omniscript element from the property set configuration.                                        | Small, 60.0              | 60.0              |
| `helpText`      | String                      | Help text of the Omniscript element from the property set configuration.                                           | Small, 60.0              | 60.0              |
| `label`         | String                      | Label of the Omniscript element from the property set configuration.                                               | Small, 60.0              | 60.0              |
| `options`       | List\<Map\<String, Object>> | Options of the Omniscript element from the property set configuration.                                             | Small, 60.0              | 60.0              |
| `radioLabels`   | List\<Map\<String, Object>> | Radio labels of the Omniscript element from the property set configuration for the radio group child questions.    | Small, 60.0              | 60.0              |
| `required`      | String                      | Specifies whether the Omniscript element is required to submit the form.                                           | Small, 60.0              | 60.0              |
| `show`          | Map\<String, Object>        | Display field details for the conditional rendering of the Omniscript element from the property set configuration. | Small, 60.0              | 60.0              |
| `text`          | String                      | Text of the Omniscript element from the property set configuration.                                                | Small, 60.0              | 60.0              |
| `type`          | String                      | Type of the Omniscript element from the property set configuration.                                                | Small, 60.0              | 60.0              |
