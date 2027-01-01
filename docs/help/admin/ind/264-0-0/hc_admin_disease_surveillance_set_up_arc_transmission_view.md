---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f65a40900e9c6531325815981a05f4a0c7eb881cea15d07a18ecaad79d5f1551
title: Set Up Transmission Chain View with Actionable Relationship Center Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_disease_surveillance_set_up_arc_transmission_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_set_up_arc_transmission_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21406abc38193b99e4dc64a454aa7fb5a3d1925230a6bc868083877a07186f34
description: Add the Account Contact Relationship graph to Account record pages to give epidemiologists and public health officials a clear visual tool for tracking infectious disease transmission.
products:
  - Health
release: "264"
---
# Set Up Transmission Chain View with Actionable Relationship Center Component

Add the Account Contact Relationship graph to Account record pages to give epidemiologists and public health officials a clear visual tool for tracking infectious disease transmission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77867e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77867e65 ">To add the ARC Relationship Graph component to a record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77867e65 ">
              <p>Health Cloud Foundation</p>
              <p>AND</p>
              <p>Health Cloud
                Starter</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you set up the transmission view, [enable person account](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US) in your org.

1. From the App Launcher, find and select **Account**.
2. Select a person account.
3. Click ![GearIcon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/admin_setup_gear_icon.png), and select **Edit Page**.
4. To create a tab, click **Add Tab** in the tab's component properties.
5. Click the new tab, and select **Contact Tracing** as the tab label.
6. From the Components panel, drag the ARC Relationship Graph component to the new tab on the Lightning page.
7. In the ARC Relationship Graph properties pane, enter a label and select **Account Contact Relationship** as the graph name.
8. Save and activate your changes.

When prompted, add the new tab to profiles, a specific app, and a record type as needed so that your users can access the new tab.