---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2976eb41ebe3f7ce63c0c3bec35917c68756524ff792def5c641cc2834cb842f
title: updateFeedback Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_function_updatefeedback.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_updatefeedback.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 969f86e02ad9c083755f98c123d9df9da02099107b72376e4ea8756c3d822069
description: Sets the feedback from the healthcare professional (HCP) to the specified type on related provider visit detailing product message records.
products:
  - Life Sciences
release: "264"
---
# updateFeedback Function

Sets the feedback from the healthcare professional (HCP) to the specified type on related provider visit detailing product message records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Syntax

```
PresentationPlayer.updateFeedback(type)
```

## Arguments

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131446e81">Argument</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131446e84">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d131446e81 "><code>type</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d131446e84 ">
              <p>The type of feedback. Supported values are: </p>
              <ul>
                <li><code>Positive</code></li>

                <li><code>Negative</code></li>

                <li><code>Neutral</code></li>

                <li><code>null</code></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Example

This example sets the reaction type to Positive on the related provider visit detailing product message record.

```
<a href="javascript:PresentationPlayer.updateFeedback('Positive');">I like the presentation</a>
```