---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7d840391e1a8d9da5ddfa2d2e78c1f61548833cc19f84f1c9ccaf899ed58c73
title: Callback Event Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_function_callback.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_callback.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7954246730c9e78a2c9008820d944862ebd591e871c0de4f19ccc05f864e7ded
description: When an event occurs in the Life Sciences Cloud mobile app, you can use a callback event function to notify the page’s JavaScript, HTML, or template. For example, events can be triggered when users pause or resume tracking presentation metrics.
products:
  - Life Sciences
release: "264"
---
# Callback Event Function

When an event occurs in the Life Sciences Cloud mobile app, you can use a callback event function to notify the page’s JavaScript, HTML, or template. For example, events can be triggered when users pause or resume tracking presentation metrics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Syntax

```
PresentationPlayer.registerEventListener(iOS_event, myCustomPlayerHandler)
```

## Arguments

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183821e78">Argument</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183821e81">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d183821e78 "><code>iOS_event</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183821e81 ">
              <p>The event that occurs on iOS. These events are supported. </p>
              <ul>
                <li><code>'cancelbuttonpress'</code>: The event is triggered when users select the
                  Cancel button.</li>

                <li><code>'pausebuttonpress'</code>: The event is triggered when users select the Pause
                  button to stop tracking presentation metrics.</li>

                <li><code>'playbuttonpress'</code>: The event is triggered when users select the Play
                  button to resume tracking presentation metrics.</li>

                <li><code>'returntovisitbuttonpress'</code>: The event is triggered when users select
                  the Visit button.</li>

                <li><code>'viewappearing'</code>: The event is triggered when a page is opened.</li>

                <li><code>'viewdisappearing'</code>: The event is triggered when a page is closed.</li>

                <li><code>'surveyflowjsonloaded'</code>: The event is triggered when the
                  <code>PresentationPlayer.getSurveyFlowJson()</code> function is called.
                </li>

                <li><code>'surveyflowjsonpassedtovisit'</code>: The event is triggered just before a
                  visit is opened.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d183821e78 "><code>myCustomPlayerHandler</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183821e81 ">Your custom JavaScript function.</td>

          </tr>
        </tbody>
      </table>