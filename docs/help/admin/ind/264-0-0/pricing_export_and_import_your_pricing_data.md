---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43516ae14704234f4b58d5b6c32c2088e2537986615a258417b4ec5053bbe719
title: Export and Import Your Pricing Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_export_and_import_your_pricing_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_export_and_import_your_pricing_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eac7400571b0ff3a2e909fd922f675d1c1e9199bfae259c8db21331ce1566504
description: To create a new package with your pricing data to reuse them in another Salesforce org, create a new package and deploy it on another Salesforce org.
products:
  - Revenue Cloud
release: "264"
---
# Export and Import Your Pricing Data

To create a new package with your pricing data to reuse them in another Salesforce org, create a new package and deploy it on another Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98359e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98359e43 ">To deploy and use a package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98359e43 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Before importing data, check your org's current decision tables to ensure you're within the limits. Importing decision tables without verifying available space may cause the data import to fail.

1. Log in to your Salesforce org that you want to export pricing data.
2. From Setup, in the Quick Find box, find and select **Package Manager**.
3. Click **New**.
4. In the Create a Package window, give your package a name and, choose to add details in the optional Description field.
5. Save your changes.
6. In the Package Detail window, select the Components tab and click **Add**.
7. Select a **Component Type**. You can select one or more component names from the displayed list.
8. Click **Add to Package**.
9. On the Package Detail page, click **Upload**.
10. Enter a Version Name. Edit the Version Number or use the auto-populated value. If needed, enter a description and set a password to protect the package.
11. Click Upload, again.
    
    After you upload the package, the installation URL is available in the Version Detail.
12. Click the installation URL on the Version Detail window or copy and paste the URL on a browser window.
    
    The installation URL prompts the user to log in to the subscriber org and then enables them to install the package in any org and enable it when ready.
13. Enter the username and password of the org where you want to install your package.
14. Select one of these options.
    - Install for admins only
    - Install for all users
    - Install for specific profiles
15. Click **Install**.
    
    Your pricing metadata is now available on your new org.