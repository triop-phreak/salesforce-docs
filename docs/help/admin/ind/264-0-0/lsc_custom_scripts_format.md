---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bf28f6b2d3037dc96e92ee04777664c91cccf0ac3c649c04c64c91b4f4e466b
title: Understand the Format and Output for Life Sciences Custom Scripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_format.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_format.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6980c53e84dd6949e65e7ac0648326a756b973e1e55c4df06ee07bc313baefea
description: Understand the format and output for custom scripts in Life Sciences Customer Engagement.
products:
  - Life Sciences
release: "264"
---
# Understand the Format and Output for Life Sciences Custom Scripts

Understand the format and output for custom scripts in Life Sciences Customer Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Format

You create custom scripts as headless Lightning web components, meaning that the component includes only the JavaScript file and the metadata configuration file. See [Create Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-introduction.html).

In the LWC, contain custom script logic in a self-calling function.

```javascript
(() => {
    // Add custom script logic here.
    ...
})();
```

## Output

Custom scripts return an array of JavaScript objects with two defined properties.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d187762e82">Property</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d187762e85">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d187762e88">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d187762e82 "><var>title</var></td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d187762e85 ">String</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d187762e88 ">The message that users see. This can be a custom label name that you can
              translate to match the current user's language.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d187762e82 "><var>status</var></td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d187762e85 ">String</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d187762e88 ">
              <p>The type of message. Statuses are: </p>
              <ul>
                <li>success: Shows a success message for checklist scripts. Not displayed for
                  validation scripts.</li>

                <li>warning: Shows a warning message for checklist scripts. For workflow and visit
                  action validation scripts, if there are warnings but not errors, users see all
                  warnings in one window, and they can choose to continue.</li>

                <li>error: Shows an error message for checklist scripts. Shows an error window for
                  validation scripts.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

See this example output.

```javascript
return [
    {
        title: "Success Message",
        status: "success",
    },
    {
        title: "Success_Message_Custom_Label",
        status: "success",
    },
    {
        title: "Warning Message",
        status: "warning",
    },
    {
        title: "Warning_Message_Custom_Label",
        status: "warning",
    },
    {
        title: "Error Message",
        status: "error",
    },
    {
        title: "Error_Message_Custom_Label",
        status: "error",
    }
];
```

## Custom Scripts Support Custom Labels

Life Sciences Custom Scripts fully supports custom labels. The supported syntax is as follows:

- With arguments: env.formatCustomLabel('XIsRestrictedForY' '{0} is restricted for {1}' \['Immunexis' accountName\]) - supports {0} {1} placeholders.
- Without arguments: env.formatCustomLabel('PleaseCorrectErrors' 'Please correct errors' \[\])
- Simple labels: directly use the label name as the title in return: return { title: 'CustomLabelName' status: 'error' } - the system resolves the label automatically.