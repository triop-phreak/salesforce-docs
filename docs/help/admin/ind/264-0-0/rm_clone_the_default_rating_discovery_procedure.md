---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 279e9a7960deb51db1bd5b84db8edc851dcff5657fb1910874dae09f29fa3007
title: Clone the Default Rating Discovery Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_clone_the_default_rating_discovery_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_clone_the_default_rating_discovery_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9357be618271da9965319b905dea4de28d6dcdcb4ab90adf6c7048f3ab7cdd8
description: Clone the predefined rating discovery procedure available with Rate Management and customize it. You can also build a custom rating discovery procedure to meet your business’s unique needs.
products:
  - Revenue Cloud
release: "264"
---
# Clone the Default Rating Discovery Procedure

Clone the predefined rating discovery procedure available with Rate Management and customize it. You can also build a custom rating discovery procedure to meet your business’s unique needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d201491e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201491e75 ">To create, update, delete, and clone rating discovery procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201491e75 ">
              <p>Pricing Discovery</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Rate Management Design Time User</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important The default rating procedure uses the Usage Ratable Summary object, which isn't generally available. Get access to the object by contacting your Salesforce account executive or create your own mappings by using your own context definition.

1. From the App Launcher, find and select **Expression Set Templates**.
2. Select **Default Rating Discovery Procedure**.
    
    Salesforce shows the rating discovery procedure in the Rating Procedure builder.
3. Click **Save As** | **New Rating Discovery Procedure**.
4. Enter a name and description for the rating procedure.
5. Save your changes.

Salesforce clones and saves the new rating discovery procedure. You can find the newly cloned rating discovery procedure in the Rating Discovery Procedures list.