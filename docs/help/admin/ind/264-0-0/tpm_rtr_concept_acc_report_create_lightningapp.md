---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d732e4491e7a938eddf99636ec24cffa1c4ebbe7189d10eeefda4816128cb312
title: Create a Lightning App Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_acc_report_create_lightningapp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_acc_report_create_lightningapp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8913a069d8cce41f0c797a8475cb8e2fa8d404fd694d18d5e059f169af10dc37
description: To view a real-time report, create a Lightning App page.
products:
  - Consumer Goods
release: "264"
---
# Create a Lightning App Page

To view a real-time report, create a Lightning App page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101621e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101621e66 ">To create a Lightning App page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101621e66 ">CGCloud Real-Time Reporting Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. Click **New**.
3. Select **App Page**, and then click **Next**.
4. Enter a label for the report. For example, Account Category Analysis.
5. Click **Next**.
6. Click **RTRTemplateComponent**, and then click **Done**.
7. Drag on the TPM Real Time Reporting Header Component to the upper part of the page.
8. In the Reporting Configuration Name field, enter a name for the report.
9. Drag on the TPM Real Time Reporting UI Component to the page.
10. Select the component type.
11. Enter the report name.
12. In the UI Mapping field of this lightning component, enter the name of the component added in the UIMapping section of the report metadata JSON.
13. Enter a title for the UI component.
14. If you want the UI component to be collapsed when the app page is opened, select **Start Collapsed**.
15. Enter the maximum height (in pixels) of the UI component.
    
    The default value is zero. The child components inherit the height of the parent component.
16. Save and activate the app page.