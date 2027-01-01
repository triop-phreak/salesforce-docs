---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da1060d7788e8bd5876cc681bff91899b3a6c2f18797380a2269e945d53f86cc
title: Turn On Supplier Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/supplier_engagement_turn_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_turn_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fa750d6c544719cee9ecc3a5a56fca58a89cd9888bf0dd222057b3e51c47f78
description: Turn on Supplier Engagement using either Salesforce Go or Supplier Preferences in Setup. Both paths enable the same underlying feature; use whichever fits your workflow.
products:
  - Net Zero
  - Manufacturing
  - Automotive
  - Consumer Goods
release: "264"
---
# Turn On Supplier Engagement

Turn on Supplier Engagement using either Salesforce Go or Supplier Preferences in Setup. Both paths enable the same underlying feature; use whichever fits your workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Supplier Management AddOn license and the External Supplier Management AddOn license, included with Net Zero Cloud and the Manufacturing, Automotive, and Consumer Goods Cloud SKUs (and other industry Cloud SKUs). See <a href="https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required licenses and permissions for Supplier Engagement, and learn how to assign them.">required licenses and permissions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1622e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1622e67 ">To turn on Supplier Engagement</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1622e67 ">System Administrator</td>

          </tr>
        </tbody>
      </table>

1. Option 1: Use Salesforce Go (recommended)
    
    Salesforce Go is the only path that creates the supplier portal site. Use this option unless you already have a supplier portal site and only need to turn on or adjust individual preferences.
    
    1. Select **Salesforce Go** from the gear menu or from the main Setup menu.
    2. Search for **Supplier Management**.
    3. Select **Get Started** or **Keep Going**.
    4. Turn on **Supplier Management**.
        
        The guided flow completes five steps for you, in order: Enable Supplier Management, Enable Digital Experiences, Create Supplier Portal Site, Enable Supplier Program Management, and Enable Supplier Target Setting.
    5. Follow the instructions in the setup flow.
    
    This single guided flow turns on all three Supplier Preferences toggles (Supplier Onboarding and Data Collection, Supplier Program Management, Supplier Target Setting) and creates the supplier portal site, so it fully replaces Option 2 for a first-time setup.
2. Option 2: Use Supplier Preferences in Setup (preferences only)
    
    This option turns on the same three preferences as Salesforce Go, but doesn't enable Digital Experiences or create the supplier portal site. Use it only to turn preferences on or off after your portal already exists — for first-time setup, use Option 1 instead.
    
    1. From **Setup**, in the **Quick Find** box, enter Supplier Management Settings, and then select **Supplier Management Settings** under Feature Settings > Supplier Management.
    2. Turn on **Supplier Onboarding and Data Collection** to onboard suppliers and collect and analyze their data.
    3. Turn on **Supplier Program Management** to create and manage supplier programs that track supplier engagement and compliance, including Cost, Quality, Emissions Reduction, and Risk Reduction categories.
    4. Turn on **Supplier Target Setting** to enable target setting for supplier management.
    
    Each toggle activates independently and takes effect immediately — there's no separate save step.