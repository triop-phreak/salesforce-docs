---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19c435a4f2e6fd5ae0b6d538b8cf93f5b570ac2761151de7c28dbbd6be3f4780
title: Add a Timeline to a Repossession Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_add_timeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_timeline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8171d3470012a18f27cea7b2d44c1174242cbd56964e9922d2d2daee73160346
description: Add the matching timeline configuration to each record page. The Repossession timeline and the Repossession Item timeline show different information.
products:
  - Automotive
release: "264"
---
# Add a Timeline to a Repossession Record Page

Add the matching timeline configuration to each record page. The Repossession timeline and the Repossession Item timeline show different information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30108e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30108e63 ">To edit Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30108e63 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30108e63 ">To view repossession timelines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30108e63 ">Industries Repossession Management</td>

          </tr>
        </tbody>
      </table>

Automotive Cloud includes two active timeline configurations that show different information: one for the Repossession record and one for the Repossession Item. Don't use them interchangeably. The prebuilt Repossession and Repossession Item record pages already include the Timeline component, so you only need these steps if you use a custom or cloned record page. You add the prebuilt component rather than building a timeline from scratch. See [Repossession and Repossession Item Timelines in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_timelines.htm&type=5&language=en_US).

1. Open your custom Repossession record page in the Lightning App Builder.
    
    Repeat these steps for the Repossession Item page if you want a timeline there too.
2. Drag the **Timeline** component onto the page.
3. Set the component's timeline configuration to the shipped Repossession or Repossession Item configuration.
4. Save the page, and activate it if it isn't already.

The timeline shows related records as activity occurs.

See also: [Repossession and Repossession Item Timelines in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_timelines.htm&type=5&language=en_US).