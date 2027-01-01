---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 705323e112680c11f177c90ba25f52440f750fdb64f7343ed48adf724b956a4d
title: Create Compliance Template Using Action Plan Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_engagement_execution_provider_compliance_create_compliance_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_execution_provider_compliance_create_compliance_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 284ab5c35a1d35dcb2c8cb5f3dfb6e6d8868ec9e7b124cd4fbef9bf8bf939e04
description: Define the structure for conducting a compliance program.
products:
  - Life Sciences
release: "264"
---
# Create Compliance Template Using Action Plan Template

Define the structure for conducting a compliance program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129091e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129091e68 ">To create a compliance template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129091e68 ">
              <p>Action Plans permission set</p>
              <p> or </p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Action Plan Templates**, and then click **New**.
2. Enter a name and a description for the action plan template.
3. Select the Action Plan Type as **Provider Engagement Compliance**
4. Select a Target Object as **Account**.
5. If needed, select these options.
    - Stop Allowed After Completion
    - Pre-Cycle Required
    - Last Cycle Behavior
    - Restart Behavior Type
6. Save your changes.
7. Create the first provider engagement compliance cycle.
    1. Click **New Provider Engagement Compliance Cycle**.
    2. Enter the cycle name and duration.
    3. Save your changes.
8. Create subsequent cycles.
    1. Click **New**.
    2. Click **Provider Engagement Compliance Cycle**.
    3. Enter the cycle name and duration.
    4. Save your changes.
    5. Repeat Step 8 to create all the required cycles.