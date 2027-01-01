---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99f0ff69b6a266258005e02729e3df09ab37c41492fda229b489a83ca1e9ae04
title: Add the Assessments Component to the Repossession Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_add_assessments_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_assessments_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b615e495753c84766a03cdb95278ada36f012814e40a8efacc156f011b46323c
description: Give specialists the panel where they add and complete pre-repossession assessments, and point it at the assessment templates that apply to the whole Repossession and to each vehicle.
products:
  - Automotive
release: "264"
---
# Add the Assessments Component to the Repossession Record Page

Give specialists the panel where they add and complete pre-repossession assessments, and point it at the assessment templates that apply to the whole Repossession and to each vehicle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57478e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57478e63 ">To edit Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57478e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Import and activate the Discovery Framework assessment templates you need. Because Discovery Framework assessments are OmniProcesses, each template has an OmniProcess Type and Sub Type. The prebuilt Repossession record page includes an Assessments tab with the Repossession Assessment Panel. Even so, set the panel's filters to point to your own assessment templates. If you use a custom or cloned record page, add the panel first. See [Assessments for Repossession](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_assessments.htm&type=5&language=en_US) and Discovery Framework.

1. Open your Repossession record page in Lightning App Builder.
    
    Repeat these steps for the Repossession Item page if you want per-item assessments there too.
2. Drag the **Repossession Assessment Panel** component onto the page.
3. To show assessments that apply to the whole Repossession, set **Common Type Filter** and **Common Sub Type Filter** to the OmniProcess Type and Sub Type of the common assessment templates.
4. To show assessments that apply to individual vehicles, set **Item Type Filter** and **Item Sub Type Filter** to the OmniProcess Type and Sub Type of the item-level templates.
5. Optionally, use **OmniProcess Fields** to choose which columns appear in the assessment library.
6. Save the page, and activate it if it isn't already.

The Common Assessments panel and a section for each Repossession Item appear on the record page, showing the templates that match your filters. Set both the Type and the Sub Type in a pair, or that section shows no assessments.

See also: [Assessments for Repossession](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_assessments.htm&type=5&language=en_US).