---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5dafdde5939ae28d548e41c593e67d1aad1857d148dfff5978117938dda142c
title: Discovery Framework and Assessments Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/discovery_framework_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.discovery_framework_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26bc3e605e7617318aa43a5f2ff15918093d65f181b04b16dcd962ae67056708
description: To set up Discovery Framework, start by completing the prerequisites.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Discovery Framework and Assessments Prerequisites

To set up Discovery Framework, start by completing the prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4351e67">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4351e67 ">To enable Discovery Framework:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4351e67 ">Customize Application</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4351e67 ">To enable Omnistudio: </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4351e67 ">OmniStudio Admin</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4351e67 ">To configure question creation settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4351e67 ">Customize Application</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4351e67 ">To edit Lightning record pages:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4351e67 ">
                <p>Customize Application</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Edit access for the page layout of the object where you’re adding the component</p>
              </td>

            </tr>
          </tbody>
        </table>

## Enable Discovery Framework

To start working with Discovery Framework, enable it in Setup.

1. From Setup, in the Quick Find box, enter Discovery Framework, and then select **General Settings**.
2. Turn on **Discovery Framework**.

## Turn On Standard Omnistudio Runtime

Discovery Framework is compatible only with Omnistudio standard objects model (Omnistudio Spring ’22 and later).

Each Omnistudio release has a unique link for downloading its managed package, plus Release Notes, installation instructions, and upgrade instructions. For a new installation, your first task is to [Prepare to Install the Omnistudio Package](https://help.salesforce.com/s/articleView?id=xcloud.os_prepare_to_install_the_omnistudio_package.htm&type=5&language=en_US). For an upgrade, your first task is to [Install or Upgrade the Omnistudio Package](https://help.salesforce.com/s/articleView?id=xcloud.os_install_or_upgrade_the_omnistudio_package.htm&type=5&language=en_US). After you install or upgrade, make sure that you have disabled Managed Package Runtime and enabled Omnistudio Metadata (for import and export) settings.

1. From Setup, in the Quick Find box, enter Omnistudio Settings, and then select **Omnistudio Settings**.
2. Turn off Managed Package Runtime.

## Configure Assessment Question Creation Settings

By default, users create assessment questions and assessment question versions simultaneously. Disable Enhanced Questions to create assessment questions and their versions independently, providing users with greater flexibility in creating assessments.

1. From Setup, in the Quick Find box, enter Discovery Framework, and then select **General Settings**.
2. Turn off **Enhanced Questions**.

## Add the Assessment Component to a Lightning Record Page

To make the Assessment component available to users, add it to a Lightning record or app home page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/images/icon_note.png)

Note For Dynamic Assessments in Public Sector Solutions, add the Assessment List component to Lightning pages instead. See [Dynamic Assessments Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_dynamic_assessments_prerequisites.htm&type=5&language=en_US).

The Assessment Lightning Web Component can be added to the record pages of Account, Contact, Case, Care Plan Activity, Clinical Service Request, Care Program Site, Program Enrollment, Application Form, and Dispute Item.

1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
2. Select **Edit** for a record page.
3. Drag the Assessment component to the page canvas.
4. Edit the tab labels as needed.
5. Select the fields to show on the Assessment card.
6. Save your changes and activate the page.