---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72b19d4cc65b9611912c41dd232e1956cad587fda906453ad4c3d110d49da0d6
title: Set Up the Multi-Object Create and Edit Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_multi_object_component_create_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_multi_object_component_create_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9110d181f618d378caff958aaae067067f0288d6f414e1530b6710b8c472355
description: Assign overrides for standard Salesforce buttons to help users in Life Sciences Cloud for Customer Engagement create or edit records with fields from multiple objects.
products:
  - Life Sciences
release: "264"
---
# Set Up the Multi-Object Create and Edit Components

Assign overrides for standard Salesforce buttons to help users in Life Sciences Cloud for Customer Engagement create or edit records with fields from multiple objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100551e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100551e66 ">To access and work with Life Sciences Cloud for Customer Engagement multi-object
              components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100551e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100551e66 ">To override standard buttons:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100551e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Multi-object Lightning components ‌are supported only for these Life Sciences objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100551e112">Lightning Component</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100551e115">Objects</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Lightning Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d100551e112 ">lsc4ce:MultiEntityCreateOverride</td>

            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d100551e115 ">Inquiry</td>

          </tr>
          <tr class="">
            <td data-label="Lightning Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d100551e112 ">lsc4ce:MultiEntityEditOverride</td>

            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d100551e115 ">
              <ul>
                <li>Account</li>

                <li>Inquiry</li>

                <li>Provider Visit</li>

                <li>Visit</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From the management settings for the object whose buttons you want to override, go to Button, Links, and Actions.
2. In the row for the New action, select **Edit** from the dropdown menu.
3. For the Lightning Experience Override, select **Lightning component**, and then select **lsc4ce:MultiEntityCreateOverride** from the dropdown.
4. Save your changes.
5. Similarly, assign the override for the Edit action. Select **lsc4ce:MultiEntityEditOverride** as the override for Lightning Experience.

The overrides that you apply to Lightning Experience also apply to the Life Sciences Cloud mobile app.