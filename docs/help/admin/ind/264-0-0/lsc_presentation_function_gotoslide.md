---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c28dbeeb9ea866d036a9a07d6af6ee18d830397dd7e4c3fa4835e22f96b9e24e
title: goToSlide Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_function_gotoslide.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_gotoslide.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c76dcaa949fe6d58d0079a8aa3b4d373d819e1b79cb220e92f4e727240599a42
description: Goes to the specified pages and assets within a presentation.
products:
  - Life Sciences
release: "264"
---
# goToSlide Function

Goes to the specified pages and assets within a presentation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

To make sure that this function opens the correct page or asset, use unique names or IDs for pages and assets within the presentation.

## Syntax

```
PresentationPlayer.gotoSlide([PageId|PageName|SourceSystemIdentifier], slideName, animation)
```

## Arguments

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185055e84">Argument</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185055e87">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d185055e84 "><code>PageId</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185055e87 ">
              <p>The ID of a page in the presentation. If left blank, the current page is used. You can
                use the <code>PageId</code> argument only to navigate to presentation pages. Use this
                format.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>PresentationPage.Id</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d185055e84 "><code>PageName</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185055e87 ">
              <p>The name of a presentation page or asset. Use this
                format.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>PresentationPage.Name</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d185055e84 "><code>SourceSystemIdentifier</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185055e87 ">
              <p>An optional external ID for the presentation content, typically provided when users
                upload presentations via the content API. Use this
                format.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>PresentationPage.SourceSystemIdentifier</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d185055e84 "><code>slideName</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185055e87 ">The name of the slide.</td>

          </tr>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d185055e84 "><code>animation</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185055e87 ">
              <p>The animation to use to open the slide. These values are supported.</p>
              <ul>
                <li><code>noanimation</code> | undefined | null: Opens the slide immediately with no
                  animation.</li>

                <li><code>swipeleft</code>: Opens the slide with a left swipe.</li>

                <li><code>swiperight</code>: Opens the slide with a right swipe.</li>

              </ul>
              <p style="margin-bottom:0;">Swipe animations can affect performance in the presentation player.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Usage

To reference another page in a presentation, first retrieve its page ID from the JSON.

Before you use the goToSlide function, include this code at the top of the HTML or other JavaScript code. The first line of code references the entire JSON file, while the second row gets the page ID, which is stored in a zero-based array.

```
var configData;
    document.addEventListener('PresentationDOMContentLoaded', (event) => { 
       configData = event.data; 
       var PageId = 
    configData.presentations[configData.presentationIndex].Pages[1].id;
    });
```

Or, you can use this code.

```
var configData = {{{.}}};
    
     var PageId = configData.presentations[confgData.presentationIndex].Pages[3].id;
```

Then, use the `goToSlide` function with that ID. For example, this code is attached to an HTML button on the presentation page.

```
<button onclick="PresentationPlayer.gotoSlide(PageId, '01_slide.html',null)" 
    class="class" type="button">Next</button>
```