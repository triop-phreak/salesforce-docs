---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 492011f2bf42d37686543151201ae332af89b0f04428830b680df9e7b1ceb0cd
title: Create a Rating Procedure by Cloning the Expression Set Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_clone_the_default_rating_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_clone_the_default_rating_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38fff4be9a63aae7df88d5bdf78b4c75b1c9cdf4b8d617cf482e431101024975
description: Clone a predefined rating procedure template, such as the Default Rating Procedure and the Negotiable Rating Procedure, available with Rate Management. You can also build a custom rating procedure to meet your business’s unique needs.
products:
  - Revenue Cloud
release: "264"
---
# Create a Rating Procedure by Cloning the Expression Set Template

Clone a predefined rating procedure template, such as the Default Rating Procedure and the Negotiable Rating Procedure, available with Rate Management. You can also build a custom rating procedure to meet your business’s unique needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55697e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55697e75 ">To create, update, delete, and clone rating procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55697e75 ">Rate Management Design Time User</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Turn on Transaction Management to view and invoke asset-based lookup tables involved in the negotiable rating procedure. Alternatively, create your own custom lookup tables.

1. From the App Launcher, find and select **Expression Set Templates**.
2. Select an expression set template, for example, **Default Rating Procedure** or the **Negotiable Rating Procedure**.
3. On the Details tab, in the Rating Procedure Versions section, click the rating procedure version that you want to work on.
    
    Salesforce opens the Rating Procedure builder in a new tab.
4. Click **Save As** | **New Rating Procedure**.
5. Enter a name and description for the rating procedure.
6. Save your changes.

#### See Also

- [Enabling Revenue Settings](https://help.salesforce.com/s/articleView?id=ind.qocal_turn_on_quote_and_order_capture.htm&type=5&language=en_US)