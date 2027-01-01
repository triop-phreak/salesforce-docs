---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b5711e548dca51b066237da400c831d2e5a966e6c48118682001a3c2ec72c20
title: Configure the Record Page Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_configure_the_record_page_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_configure_the_record_page_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c41dc83d2380578719ba9ee2000d7b514e3e502f837bb9c7367c097f0d4c2762
description: Wire the activated flows to the Resource Call Out record page so that the UI triggers the correct flow.
products:
  - Energy and Utilities
release: "264"
---
# Configure the Record Page Components

Wire the activated flows to the Resource Call Out record page so that the UI triggers the correct flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Energy &amp; Utilities - Growth, Field Service for Energy &amp; Utilities, and Contractors for Energy &amp; Utilities</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d52317e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52317e72 ">To configure record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52317e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Open a Resource Call Out record page.
2. Click the gear icon, and select **Edit Page**.
3. Select the roster generation component, and set its flow name to your activated roster flow.
4. Save and activate the page.
5. On a Resource Call Out record page, open the **Call Out Roster** tab, click the gear icon, and select **Edit Page**.
6. Select the call out roster component, and set the rank resources flow API name to your activated flow.
7. Save and activate the page.

Creating a callout with a service appointment generates requirements by pay grade, and generating a roster from those requirements creates ranked, queued assignments.