---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9439f152192c8a10bf444251d9569924a9c8e88fc34ecbfcaf669e03b37a7bac
title: saveState Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_function_savestate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_savestate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6f304906a098e993ede8710723f79e32ea0a7dc236af16d4da2efb2ce51424a
description: Saves data about the presentation’s state to the state property in the JSON that’s supplied to the presentation’s Mustache template. Stores the state on the user’s device so that users can resume a presentation and continue where they left off in the same session or a future session.
products:
  - Life Sciences
release: "264"
---
# saveState Function

Saves data about the presentation’s state to the state property in the JSON that’s supplied to the presentation’s Mustache template. Stores the state on the user’s device so that users can resume a presentation and continue where they left off in the same session or a future session.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Syntax

```
PresentationPlayer.saveState(state)
```

## Arguments

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d218738e81">Argument</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d218738e84">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d218738e81 "><code>state</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d218738e84 ">
              <p>Any string that represents the state of the presentation, typically in JSON format.
                For example, the presentation state, such as the current slide position, user preferences,
                or progress tracking.</p>
              <p style="margin-bottom:0;">State values are stored and saved for each presentation and visit.
                When users resume a presentation from a visit, they return to their previous
                state.</p>
            </td>

          </tr>
        </tbody>
      </table>