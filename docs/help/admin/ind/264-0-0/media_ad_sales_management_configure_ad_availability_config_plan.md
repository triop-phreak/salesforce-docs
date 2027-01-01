---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 409bf79bff40ddb473dde069beb2b6ce89ef9965e373ff15b7f239648a3a7e82
title: Media Plan Customizations with Ad Availability View Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_availability_config_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e2ee215f0ef665c1b5faf1a0e46a06d88a4fc2aa4638bca913d35d05d0aa90a
description: Media planners and sales reps create media plans to manage the complete quoting process for media campaigns of advertisers. Admins can customize various media plan aspects to customize media plans based on the company's unique quoting process requirements.
products:
  - Media
release: "264"
---
# Media Plan Customizations with Ad Availability View Configuration

Media planners and sales reps create media plans to manage the complete quoting process for media campaigns of advertisers. Admins can customize various media plan aspects to customize media plans based on the company's unique quoting process requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Create Media Plan Modal Customizations

Admins can customize the Ad Availability View Configuration record named Modal Metadata with the `Modal` configuration type and the `mediaplanmodal` configuration key to decide the list of sections and fields that are shown on the Create Media Plan modal. Here are some examples of the possible customizations:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e74">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e77">Default Configuration Value Snippet</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e80">Customized Configuration Value Snippet</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e74 ">Add a custom field with the API name Notes__c from the Ad Quote object to the
              Media Plan Details section of the modal</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e77 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
        "section": {
          "label": "Media Plan Details",
          "isVisible": true,
          "key": "Media-Plan-Details",
          "sequence": 2,
          "fields": [
            {
              "objectApiName": "AdOpportunity",
              "fieldApiName": "AgencyId",
              "isReadOnly": true,
              "isRequired": false,
              "sequence": 3
            },
       ]
        }
      }</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e80 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
        "section": {
          "label": "Media Plan Details",
          "isVisible": true,
          "key": "Media-Plan-Details",
          "sequence": 2,
          "fields": [
            {
              "objectApiName": "AdQuote",
              "fieldApiName": "Notes__c",
              "isReadOnly": false,
              "isRequired": false,
              "sequence": 3,
              "label": "Notes"
            }
          ]
        }
      }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e74 ">Add a new section to list the approvers of the media plan in the modal</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e77 ">N/A</td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e80 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
        "section": {
          "label": "Approvers",
          "isVisible": true,
          "key": "Media-Plan-Approvers",
          "sequence": 3,
          "fields": [
            {
              "objectApiName": "AdOpportunity",
              "fieldApiName": "FinanceApprover__c",
              "isReadOnly": false,
              "isRequired": true,
              "sequence": 1,
              "label": "Finance Team Approver"
            },
            {
              "objectApiName": "AdOpportunity",
              "fieldApiName": "LegalApprover__c",
              "isReadOnly": false,
              "isRequired": false,
              "sequence": 2,
              "label": "Legal Counsel Approver"
            }
       ]
        }
      }</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

You can only add fields from Opportunity, Ad Opportunity, Quote, and Ad Quote objects to the Create Media Plan modal. Fields from Quote and Ad Quote can be editable whereas fields from Opportunity and Ad Opportunity remain as read-only.

## Media Plan Summary Component Customizations

Admins can customize the Ad Availability View Configuration record named Summary Metadata with the `Summary` configuration type and the `summary` configuration key to decide the list of fields that are shown on the Media Plan Summary component in a media plan. Here are some examples of the possible customizations:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e155">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e158">Default Configuration Value Snippet</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e161">Customized Configuration Value Snippet</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e155 ">Display a custom field with the API name PointOfContact__c from the Account
              object on the component</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e158 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
      "summaryColumns": [
        {
          "entityName": "AdOpportunity",
          "fieldApiName": "DealType"
        }
  ]
}</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e161 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
      "summaryColumns": [
        {
          "entityName": "AdOpportunity",
          "fieldApiName": "DealType"
        },
        {
          "entityName": "Account",
          "fieldApiName": "PointOfContact__c"
        }
    }
  ]
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e155 ">Add a custom field named ROI__c from the AdQuote object as a key performance
              indicator (KPI) on the component</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e158 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
      "kpiColumns": [
        {
          "entityName": "AdQuote",
          "fieldApiName": "Budget"
        },
        {
          "entityName": "AdQuote",
          "fieldApiName": "MediaType"
        }
      ]
    }</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e161 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
      "kpiColumns": [
        {
          "entityName": "AdQuote",
          "fieldApiName": "Budget"
        },
        {
          "entityName": "AdQuote",
          "fieldApiName": "MediaType"
        }
        {
          "entityName": "AdQuote",
          "fieldApiName": "ROI__c"
        }
      ]
    }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e155 ">Remove the Deal Type field from the component</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e158 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
      "summaryColumns": [
        {
          "entityName": "AdOpportunity",
          "fieldApiName": "DealType"
        },
        {
          "entityName": "Account",
          "fieldApiName": "Name"
        }</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e161 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
      "summaryColumns": [
        {
          "entityName": "Account",
          "fieldApiName": "Name"
        }</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

Customize the Ad Availability View Configuration record named Summary Metadata with the `Summary` configuration type and the `summary-media-type-color` configuration key to configure color codes for media types on the Media Plan Summary component. Here are some examples of the possible customizations:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e248">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e251">Default Configuration Value Snippet</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e254">Customized Configuration Value Snippet</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e248 ">Configure Color Codes</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e251 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
"#9D53F2"
       }
</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e254 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{

"Digital":"#9d53f2",
 "Print":"#f253c2",
"Radio":"#7df253"
       }
</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

You can only add fields from Account, Opportunity, Ad Opportunity, Quote, and Ad Quote objects to the Media Plan Summary component.

## Ad Placement Quick Action Customizations

Admins can customize the Ad Availability View Configuration record named Media Grid Row Actions with the `Screen` configuration type and the `grid-rowactions` configuration key to decide the list of quick actions that are available for the ad placements in a media plan. Here are some examples of the possible customizations:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e315">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e318">Default Configuration Value Snippet</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e321">Customized Configuration Value Snippet</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e315 ">Turn off the ability for media planners and sales reps to clone ad placements
              in a proposal</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e318 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "actions": [
    {
      "label": "Edit",
      "key": "edit"
    },
    {
      "label": "Clone",
      "key": "clone"
    },
    {
      "label": "Delete",
      "key": "delete"
    }
  ]
}</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e321 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "actions": [
    {
      "label": "Edit",
      "key": "edit"
    },
    {
      "label": "Delete",
      "key": "delete"
    }
  ]
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e315 ">Change the label of the Delete quick action to Remove</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e318 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "actions": [
    {
      "label": "Edit",
      "key": "edit"
    },
    {
      "label": "Clone",
      "key": "clone"
    },
    {
      "label": "Delete",
      "key": "delete"
    }
  ]
}</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e321 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "actions": [
    {
      "label": "Edit",
      "key": "edit"
    },
    {
      "label": "Clone",
      "key": "clone"
    },
    {
      "label": "Remove",
      "key": "delete"
    }
  ]
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e315 ">Add a quick action to execute a custom process to validate ad placements
              against the laws and regulations of the relevant to the address of the
              advertiser</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e318 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "actions": [
    {
      "label": "Edit",
      "key": "edit"
    },
    {
      "label": "Clone",
      "key": "clone"
    },
    {
      "label": "Delete",
      "key": "delete"
    }
  ]
}</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e321 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "actions": [
    {
      "label": "Edit",
      "key": "edit"
    },
    {
      "label": "Clone",
      "key": "clone"
    },
    {
      "label": "Delete",
      "key": "delete"
    },
    {
      "label": "Check Compliance",
      "key": "check_compliance"
    }
  ]
}</code></pre>
              <p style="margin-bottom:0;">To learn about to get the required ad placement information to execute custom
                processes, see <a href="https://help.salesforce.com/s/articleView?language=en_US&amp;id=ind.media_ad_sales_management_setup_customization_message_service_other.htm" target="_blank">Ad Placement Table Refresh
                  and Quick Action Execution with Message Channels</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Line Item Configuration Panel Tab Customizations

Admins can customize the Ad Availability View Configuration record named Side Panel Tabs Metadata with the `Screen` configuration type and the `sidepanel` configuration key to decide the list of tabs that are available on the Line Item Configuration panel. Here are some examples of the possible customizations:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e421">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e424">Default Configuration Value Snippet</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e427">Customized Configuration Value Snippet</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e421 ">Change the label of the Line Item tab to Item Setting</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e424 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "tabsMetadata": [
    {
      "label": "Line Item",
      "isVisible": true,
      "flowApiName": null,
      "key": "lineitemdetails",
      "isSelected": true
    }
  ]
}</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e427 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "tabsMetadata": [
    {
      "label": "Item Setting",
      "isVisible": true,
      "flowApiName": null,
      "key": "lineitemdetails",
      "isSelected": true
    }
  ]
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e421 ">Hide the Attribute tab for media planners and sales reps</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e424 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
      "label": "Attribute",
      "isVisible": true,
      "key": "attributes",
      "flowApiName": null,
      "isSelected": false
    }</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e427 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
      "label": "Attribute",
      "isVisible": false,
      "key": "attributes",
      "flowApiName": null,
      "isSelected": false
    }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e421 ">Add a custom tab called Notes that launches a flow with the API named
              AdPlacementMediaPlanNotes</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e424 ">N/A</td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e427 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
      "label": "Notes",
      "isVisible": true,
      "flowApiName": "AdPlacementMediaPlanNotes",
      "key": "tab1",
      "isSelected": false
    }</code></pre>
              <p style="margin-bottom:0;">Admins can create a flow based on the company's requirements and then use a
                custom tab to launch the flow. To make sure that the flow is run in context of an
                ad placement, admins must use a Text data type input variable in the flow to pass
                the ID of the ad quote line associated with the ad placement into the flow. The
                input variable name must be <samp class="parmname">AdQuoteLineId</samp>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e421 ">Ensure that the Line Item Configuration panel opens in the Delivery tab by
              default</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e424 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "tabsMetadata": [
    {
      "label": "Line Item",
      "isVisible": true,
      "flowApiName": null,
      "key": "lineitemdetails",
      "isSelected": true
    },
    {
      "label": "Targeting",
      "isVisible": true,
      "flowApiName": null,
      "key": "targeting",
      "isSelected": false
    },
    {
      "label": "Delivery",
      "isVisible": true,
      "flowApiName": null,
      "key": "delivery",
      "isSelected": false
    }</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e427 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "tabsMetadata": [
    {
      "label": "Line Item",
      "isVisible": true,
      "flowApiName": null,
      "key": "lineitemdetails",
      "isSelected": false
    },
    {
      "label": "Targeting",
      "isVisible": true,
      "flowApiName": null,
      "key": "targeting",
      "isSelected": false
    },
    {
      "label": "Delivery",
      "isVisible": true,
      "flowApiName": null,
      "key": "delivery",
      "isSelected": true
    }</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

Each tab in the Line Item Configuration panel is uniquely identified by a restricted set of keys. You can change the label of the tabs but can't change the keys of the tabs. Here's the list of keys for each tab that's provided:

 
| Default Tab Label | Restricted Tab Key |
| --- | --- |
| Line Item Details | lineitemdetails |
| Delivery | delivery |
| Attribute | attributes |
| Creatives | creatives |
| Bundle Items | bundles |
| Targeting | targeting |

If you add a custom tab, the key of the custom tab must start with tab. For example, the key for a custom tab can be tab1, and the key for another custom tab can be tabAdditional.

When configuring a new field, use these values for the data type in the context definition and the configuration record fields.

| Field Type | Data Type in Context Definition | Data Type in Configuration Record |
| --- | --- | --- |
| Boolean | BOOLEAN | Boolean |
| Currency | CURRENCY | Currency |
| Email | STRING | Email |
| Number or Decimal | NUMBER | Double |
| Percentage | PERCENT | Percent |
| Phone | STRING | Phone |
| Picklist | PICKLIST | Picklist |
| Multi Picklist | PICKLIST | MultiPicklist |
| Text | STRING | String |
| Date | DATE | Date |
| URL | STRING | Url |
| Date-Time | DATE TIME | DateTime |

Salesforce supports these data types are not supported on the line item configuration panel tab:

- Boolean
- Currency
- Email
- Number/Decimal
- Percentage
- Phone
- Picklist
- Multi Picklist
- Text
- Date
- URL

Salesforce doesn't support these data types on the tab:

- Time
- Lookup
- GeoLocation
- Set Up

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note The decision tables provided in the output of the ASM Metadata Header Rules parent decision table control the overrides to the Line Item Configuration panel tabs and quick actions. For more information, see [Media Plan Customizations with Decision Tables](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table.htm&type=5&language=en_US).

## Line Item Tab Customizations

Admins can customize the Ad Availability View Configuration record named LineItemDetails Tab Data with the `Tab` configuration type and the `sidepanel-lineitemdetails` configuration key to decide the list of sections and fields that are shown on the Line Item tab of the Line Item Configuration panel. Here are some examples of the possible customizations:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e868">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e871">Default Configuration Value Snippet</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e874">Customized Configuration Value Snippet</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e868 ">Change the default label of the Start Date and End Date fields to Start Date
              Time and End Date Time</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e871 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
              "entityName": "AdQuoteLine",
              "fieldApiName": "AdRequestedStartDate",
              "isReadOnly": false,
              "isRequired": true,
              "datatype": "DateTime",
              "mappedContextAttributeName": "AdRequestedStartDate"
            },
            {
              "entityName": "AdQuoteLine",
              "fieldApiName": "AdRequestedEndDate",
              "isReadOnly": false,
              "isRequired": true,
              "datatype": "DateTime",
              "mappedContextAttributeName": "AdRequestedEndDate"
            }</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e874 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
              "entityName": "AdQuoteLine",
              "fieldApiName": "AdRequestedStartDate",
              "isReadOnly": false,
              "isRequired": true,
              "datatype": "DateTime",
              "label": "Start Date Time",
              "mappedContextAttributeName": "AdRequestedStartDate"
            },
            {
              "entityName": "AdQuoteLine",
              "fieldApiName": "AdRequestedEndDate",
              "isReadOnly": false,
              "isRequired": true,
              "datatype": "DateTime",
              "label": "End Date Time",
              "mappedContextAttributeName": "AdRequestedEndDate"
            }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e868 ">Add a new column in the Details section to show the product code of the ad
              placement</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e871 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
        "section": {
          "label": "Details",
          "isVisible": true,
          "key": "Product",
          "isCollapsed": true,
          "fields": [
            {
              "entityName": "QuoteLineItem",
              "fieldApiName": "LineNumber",
              "isReadOnly": true,
              "datatype": "String"
              }</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e874 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
        "section": {
          "label": "Details",
          "isVisible": true,
          "key": "Product",
          "isCollapsed": true,
          "fields": [
            {
              "entityName": "QuoteLineItem",
              "fieldApiName": "LineNumber",
              "isReadOnly": true,
              "datatype": "String"
            },
            {
              "entityName": "QuoteLineItem",
              "fieldApiName": "Product2.ProductCode",
              "isReadOnly": true,
              "datatype": "String",
              "label": "Code"
            },</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e868 ">Keep the Pricing section collapsed by default when the Line Item Details tab
              opens.</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e871 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
        "section": {
          "label": "Price",
          "isVisible": true,
          "key": "Pricing",
          "fields": [
            {
              "entityName": "QuoteLineItem",
              "fieldApiName": "UnitPrice",
              "isReadOnly": true,
              "isRequired": false,
              "datatype": "Currency"
            },</code></pre>
            </td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e874 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
        "section": {
          "label": "Price",
          "isVisible": true,
          "key": "Pricing",
          "isCollapsed": true,
          "fields": [
            {
              "entityName": "QuoteLineItem",
              "fieldApiName": "UnitPrice",
              "isReadOnly": true,
              "isRequired": false,
              "datatype": "Currency"
            },</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e868 ">Add a new section named Price Change Notes and add the custom field with the
              API name PriceChangeNotes__c from the Ad Quote Line object in the section</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e871 ">N/A</td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e874 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
        "section": {
          "label": "Price Change Notes",
          "isVisible": true,
          "key": "Notes",
          "isCollapsed": true,
          "fields": [
            {
              "entityName": "AdQuoteLineItem",
              "fieldApiName": "PriceChangeNotes__c",
              "isReadOnly": false,
              "datatype": "String",
              "label": "Additional Comments About Price Changes"
            },</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e868 ">Add fields to capture the maximum duration for audio and video products</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e871 ">N/A</td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e874 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
        "section": {
          "label": "Details",
          "isVisible": true,
          "key": "Product",
          "isCollapsed": true,
          "fields": [
            {
              "entityName": "AdQuoteLine",
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"fieldApiName": "MaxDuration",
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"isReadOnly": false,
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"datatype": "Double",
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"mappedContextAttributeName": "MaxDuration"
            },</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e868 ">To indicate whether the viewers can skip the audio and video products</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e871 ">N/A</td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e874 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
        "section": {
          "label": "Details",
          "isVisible": true,
          "key": "Product",
          "isCollapsed": true,
          "fields": [
            {
              "entityName": "AdQuoteLine",
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"fieldApiName": "Skippable",
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"isReadOnly": false,
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"datatype": "Picklist",
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"mappedContextAttributeName": "Skippable"
            },</code></pre>
              <p style="margin-bottom:0;">To limit the visibility of the Max Duration and Skippable to Video and Audio
                products, update the <span class="keyword">ASM Draft FieldConfig Rules</span> and
                <span class="keyword">ASM Draft Amend FieldConfig Rules</span> lookup tables. For more
                information, see <a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_plan.htm&amp;release=264.0.0&amp;type=5" title="Media planners and sales reps create media plans to manage the complete quoting process for media campaigns of advertisers. Admins can customize various media plan aspects to customize media plans based on the company's unique quoting process requirements.">Decision Tables Customization for Max Duration and Skippable
                  Fields for Audio and Video Products.</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

If you make a field editable, such as Sales Price (UnitPrice), add the `mappedContextAttributeName` property to the field's entry in the configuration value. Set the value to the context attribute name that maps to the field in `QuoteEntitiesMapping`. Use the context that's linked to your default pricing procedure.

This example shows an editable Sales Price field:

```json
{
  "entityName": "QuoteLineItem",
  "fieldApiName": "UnitPrice",
  "isReadOnly": false,
  "isRequired": false,
  "datatype": "Currency",
  "label": "Sales Price",
  "mappedContextAttributeName": "<context attribute name>"
}
```

Replace `<context attribute name>` with your value.

## Check Availability Customizations

Media planners can check ad placement status in external ad servers during media planning. Icons in the Ad Placements table show availability, and planners can customize the column with preferred values.

Attention Before you create the configuration record, create your preferred picklist values for the availability status on the ad quote line object. Examples include Not Available, Partially Available, and Available. For more information, see [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US).

Create an Ad Availability Configuration record with the configuration key AdAvailsConfig as shown in this sample snippet. Make sure that the availability status in the configuration value matches the picklist values that you created on the ad quote line object.

```json
[
  {
    "minValue": 0,
    "maxValue": 0.1,
    "availabilityStatus": "Not Available",
    "iconDetail": {
      "iconName": "utility:ban",
      "iconStyleProps": {
        "--slds-c-icon-color-foreground-default": "var(--slds-g-color-palette-pink-60)"
      }
    }
  },
  {
    "minValue": 0.1,
    "maxValue": 0.5,
    "availabilityStatus": "Partially Available",
    "iconDetail": {
      "iconName": "utility:away",
      "iconStyleProps": {
        "--slds-c-icon-color-foreground-default": "var(--slds-g-color-palette-yellow-60)"
      }
    }
  },
  {
    "minValue": 0.5,
    "maxValue": 1,
    "availabilityStatus": "Available",
    "iconDetail": {
      "iconName": "utility:success",
      "iconStyleProps": {
        "--slds-c-icon-color-foreground-default": "var(--slds-g-color-palette-teal-40)"
      }
    }
  },
  {
    "minValue": 1,
    "maxValue": 1.01,
    "availabilityStatus": "Available",
    "iconDetail": {
      "iconName": "utility:success",
      "iconStyleProps": {
        "--slds-c-icon-color-foreground-default": "var(--slds-g-color-palette-teal-40)"
      }
    }
  }
]
```

The minValue and maxValue ranges in your configuration list define how availability statuses appear in the Availability Status column. When you check a line item's availability, the system calculates the ratio of available units to total units. The system then evaluates this ratio against your configuration to determine what shows in the column:

- If the ratio is at least the minValue but less than themaxValue, the system assigns the corresponding status to the Availability Status field. You can visually represent these statuses by setting the iconName to a standard utility icon, for example utility:success, utility:circle, or utility:error. You can define the icon's color in iconStyleProps. For a complete list of icons, see [Icons](https://www.lightningdesignsystem.com/2e1ef8501/p/83309d-icons).
- If the ratio doesn't match a configured range, the status field remains unpopulated.
- If the status field is blank or no active AdAvailsConfig record exists, the column shows the numerical ratio instead of an icon. The column shows the ratio only when the system populates the AvailableAdServerUnits and TotalAdServerUnits fields after the availability check.

## Update Media Plan Line Items in Bulk

The bulk updates feature significantly enhances the efficiency of the media planning process by allowing users to perform mass updates directly within the Media Planning Grid. This feature eliminates the need to configure line items individually and helps you save time and reduce errors when managing media plans with dozens or hundreds of placements.

Admins can customize the Ad Availability View Configuration record named `Media Products Bulk Edit` with the `Modal` configuration type and the `modal-bulk-lineitemdetails` configuration key to configure the line item fields for bulk edit.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e1122">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e1125">Default Configuration Value Snippet</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57156e1128">Customized Configuration Value Snippet</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e1122 ">Configure bulk edits of line items</td>

            <td data-label="Default Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e1125 ">N/A</td>

            <td data-label="Customized Configuration Value Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d57156e1128 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">"modalData":{"content":[{"tab":{"label":"Common","key":"&lt;common&gt;","sequence":1,"fields":[{"entityApiName":"AdQuoteLine","fieldApiName":"AdRequestedStartDate","label":"Start Date","sequence":1},{"entityApiName":"AdQuoteLine","fieldApiName":"AdRequestedEndDate","label":"End Date","sequence":2},{"entityApiName":"AdQuoteLine","fieldApiName":"AdEndDate","label":"End Date","sequence":3},{"entityApiName":"QuoteLineItem","fieldApiName":"DiscountAmount","label":"Discount (Amount)"},{"entityApiName":"QuoteLineItem","fieldApiName":"Discount","label":"Discount (Percentage)"},{"entityApiName":"QuoteLineItem","fieldApiName":"NetUnitPrice","label":"Offer Price","sequence":5}]}},{"tab":{"label":"Digital","key":"Digital","sequence":2,"fields":[{"entityApiName":"AdQuoteLine","fieldApiName":"PricingModel","sequence":1},{"entityApiName":"QuoteLineItem","fieldApiName":"Quantity","label":"Calculated Units","sequence":2}]}},{"tab":{"label":"Linear","key":"Linear","sequence":3,"fields":[{"entityApiName":"AdQuoteLine","fieldApiName":"PricingModel","label":"Pricing Model","sequence":1},{"entityApiName":"QuoteLineItem","fieldApiName":"UnitOfMeasure","label":"Unit of Measure","sequence":2},{"entityApiName":"AdQuoteLine","fieldApiName":"AdRequestedStartDate","label":"Start Date","sequence":3}]}}]}}</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Configure Auto Save on Line Item Configuration Panel

Admins can create an Ad Availability View Configuration record with the `enableAutoSave` configuration key and the `true` configuration value to configure the autosave of line item configuration panel. When you turn on this feature, Salesforce saves your line item configuration changes when you switch between tabs. If you navigate away from a tab with unsaved updates, Salesforce applies your changes across all tabs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note Salesforce saves your configuration changes when you switch between tabs, except on the Targeting tab and custom tabs.

## Configure Read-Only Mode on Media Plans

Read-only mode locks the media plan grid, side panel, and the spot and the inventory calendar grids for any quote in a read-only status, so no one can change an approved or closed plan. To configure the read-only mode on media plans, admins create an Ad Availability View Configuration record with these elements:

- Configuration Key: `media-plan-locked-statuses`.
- Configuration Value: The comma-separated list of quote statuses that trigger the read-only mode, for example, In Approval or Closed.
- Is Active: True

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important

Read-only mode applies the next time a planner opens or refreshes a media plan whose quote status matches your list. To restore standard editable behavior, deselect Is Active on the Ad Availability View Configuration record. The change takes effect on the next page refresh.

## Configure Reorder of Line Items in Quote Line Groups

Admins can create an ad availability view configuration record with the `line-item-custom-sort-fields` configuration key to control which line item fields appear in the custom sort window. Admins can select the fields that uniquely identify each line item for sorting.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note

You can specify up to five fields for sorting. If you specify more than five, the system uses only the first five.

Here's a sample configuration snippet:

```json
[
{"fieldApiName": "AdQuoteLine.MediaType",
"label": "Media Type"},
{"fieldApiName":
"AdQuoteLine.QuoteLineItem.Product2.Name",
"label": "Product"},
{"fieldApiName":
"AdQuoteLine.QuoteLineItem.NetTotalPrice",
"label": "Net Total"}
]
```

- **[Customize Linear Media Plans with Ad Availability View Configuration Records](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_linear_configure_ad_availability_config_plan.htm&release=264.0.0&type=5)**  
    Media planners and sales reps create media plans to manage the complete quoting process for linear media campaigns of advertisers. Admins can customize various media plan aspects to tailor media plans based on the company's unique quoting process requirements.
- **[Configure Spot Calendar for Linear Media Planning](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_linear_spot_cal_configure.htm&release=264.0.0&type=5)**  
    Configure the spot calendar by updating the Ad Availability View Configuration object. This configuration defines the layout and behavior of the spot calendar.