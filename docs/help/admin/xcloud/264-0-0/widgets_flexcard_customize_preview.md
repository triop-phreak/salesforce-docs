---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acb4683d93dc1aa2194572686642ccbb19bb206aa07a3bfb575b79c6026fa6f9
title: Customization and Preview of Widget FlexCards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_flexcard_customize_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_flexcard_customize_preview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f1d960a42842c86a318e1e880e3cb2da7f39bfbb65d0f3b8306ff0af8ef3ec0
description: After you clone a widget, use Omnistudio FlexCards to customize and preview your widget Flexcard.
products:
  - Loyalty Management
release: "264"
---
# Customization and Preview of Widget FlexCards

After you clone a widget, use Omnistudio FlexCards to customize and preview your widget Flexcard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Widget Customization

Review these resources to learn how you can customize widget FlexCards.

- [Get to Know the FlexCard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_get_to_know_the_flexcard_designer.htm&type=5&language=en_US)
- [Get Started with FlexCards](https://help.salesforce.com/s/articleView?id=xcloud.os_get_started_with_flexcards.htm&type=5&language=en_US)
- [Build a FlexCard with the FlexCard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_build_a_flexcard_with_the_flexcard_designer.htm&type=5&language=en_US)
- [Work With Data in the FlexCard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_work_with_data_in_the_flexcard_designer.htm&type=5&language=en_US)
- [Create and Apply FlexCard Elements Custom CSS](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_elements_custom_css.htm&type=5&language=en_US)

## Widget Preview

Review these resources to learn how you can preview and test your widget customization.

- [FlexCard Designer Preview](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_designer_preview.htm&type=5&language=en_US)
- [Test Data Source Settings on a FlexCard](https://help.salesforce.com/s/articleView?id=xcloud.os_test_data_source_settings_on_a_flexcard.htm&type=5&language=en_US)
    
    If you can’t view merge fields in your widget, add merge field values as test parameters on the Setup tab to populate values for the merge fields.

All widgets have these common test parameters that determine who can view the widgets:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48051e142">Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48051e145">Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d48051e142 ">VisibilityType</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d48051e145 ">
              <p>Use this parameter to decide who can view a widget.</p>
              <p>Apart from the Join
                Program widget, the remaining widgets can be shown to all members or certain
                members based on the current tier, points balance, campaign, or segment of the
                members.</p>
              <p>Enter these values for each visibility type:</p>
              <ul>
                <li>All members—all</li>
                <li>Members of a specific tier—memberTier</li>
                <li>Members whose points balance is above a specified
                  value—pointsBalance</li>
                <li>Members part of a specific campaign—campaignMember</li>
                <li>Members part of a specific Data Cloud segment—marketSegment</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d48051e142 ">VisibilityMap</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d48051e145 ">Use this parameter to decide the criteria that decides which members can view a
              widget. This value must be provided in the Base64 format of a JSON. </td>

          </tr>
        </tbody>
      </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example Here’s a few sample JSONs for the VisibilityMap test parameter:

```
{
    "VisibilityType" : "all",
    "VisibilityMap" : {}
}
```

```
"VisibilityType" : "memberTier",
    "VisibilityMap". : 
    {
  "tierGroups": [
    {
      "tierGroupName": "Inner Circle Tier Group",
      "tiers": [
        "Platinum"
      ]
    },
    {
      "tierGroupName": "Inner Circle Tier Group",
      "tiers": [
        "Gold"
      ]
    }
  ]
}
```

```
"VisibilityType" : "pointsBalance"
    "VisibilityMap" : 
        {
            "currencyName" : "miles",
            "points" :2000
        }
```

```
"VisibilityType" : "campaignMember"
    "VisibilityMap" : 
    {
        "campaignName": "High Value Members"
    }
```

```
"VisibilityType" : "marketSegment",
    "VisibilityMap" : 
    {
        "Sydney Members": [
        "New York Members",
        "London Members",
        "Tokyo Members"
  ]
}
```