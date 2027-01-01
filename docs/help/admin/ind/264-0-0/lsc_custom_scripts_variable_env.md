---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c54f332fe0cdc5e870650dbb6d96028ee731b11553d46e7cc3a6c8e103b09ee2
title: Environment Variable
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_variable_env.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_variable_env.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03f07dbebadab935c6366334df9928ed5f21e845f610dc5cf9ae11fde06496b6
description: The environment (env) variable manages environment settings. You can retrieve or create environment option values, get log information, and format labels for localization.
products:
  - Life Sciences
release: "264"
---
# Environment Variable

The environment (env) variable manages environment settings. You can retrieve or create environment option values, get log information, and format labels for localization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## getOption(name)

Returns the value of the environment option. These options are set by default.

- fromStatus:
    - On desktop, fromStatus is set to the current value of a controlling field for the workflow path. This is set only when a Record Update action runs.
    - On the Life Sciences Cloud mobile app, fromStatus is set to the current value of the field to be updated by a Record Update action. This is set only when a Record Update action runs.
- toStatus: The new value of the field to be updated by a Record Update action. This is set only when a Record Update action runs.
- fieldName: The name of the field to be updated by a Record Update action. This is set only when a Record Update action runs.
- actionName: The action that triggered the script.
    - For workflow path validation and checklist scripts, this is the Label field value on the LifeSciStageAction record. In the Admin Console, this value is the action's Button Label. If the value is a custom label name in the format `namespace.LabelName`, the script receives the stored name, not the translated value.
    - For visit action validation scripts, the value is `Save`, `Submit`, or `Sign`. The `Sign` value covers both digital signatures and paper signatures.

  
| Parameter | Type | Description |
| --- | --- | --- |
| name | String | The name of the option to retrieve. |

## setOption(name, value)

Sets an environment option based on the name and value.

  
| Parameter | Type | Description |
| --- | --- | --- |
| name | String | The name of the option to set. |
| value | Object | The value of the option to set. |

## log(msg)

Logs a message to the browser console with the prefix "JS LOG: ".

  
| Parameter | Type | Description |
| --- | --- | --- |
| msg | String | The message to be logged to the browser console. |

## formatCustomLabel(key, defaultValue, argumentsList)

Translates a given custom label to match the current user’s locale and replaces %@ symbols with given arguments. The resulting JavaScript object should be set to the title attribute in the returned message.

  
| Parameter | Type | Description |
| --- | --- | --- |
| key | String | The name of the custom label. |
| defaultValue | String | A default value to use when no custom label is found. |
| argumentsList | Array | An array of strings to use to replace placeholders in custom labels. |