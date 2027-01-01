---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3a238d572f9294d82a4d80585f3b6c1bc4746b9b7fcb28e9443c1a3769a7a54
title: Configure the Quote Record Page for Multisite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_configure_quote_record_page_multisite.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_configure_quote_record_page_multisite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b41b1a9f3802c60c156fee7df7e54f8e29df687bfb522ea7e35b07ef2da9145
description: Customize the Quote record page by adding transaction line editors and recipient wrappers to improve the quoting experience.
products:
  - Energy and Utilities
release: "264"
---
# Configure the Quote Record Page for Multisite

Customize the Quote record page by adding transaction line editors and recipient wrappers to improve the quoting experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101366e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101366e70 ">To create user profiles and users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101366e70 ">Energy &amp; Utilities Cloud Features</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Quotes**.
2. Open any Quote record.
3. Click the **Setup** gear icon, and then select **Edit Page**.
4. Add the Quote Line Items tab and component.
    1. Add a new tab, select tab label Custom, and add the custom label Quote Line Items.
    2. From the Components list, search for **Transaction Line Editor**.
    3. Drag the component to the Quote Line Items tab.
    4. Configure the Display Columns to include all the required fields: **Product Name**, **Quantity**, **Quote Recipient Group Name**, **Quote Line Item Recipient Name**, **Start Date**, **End Date**, **List Price**, **Net Unit Price**, **Net Total Price**, and **Total Price**.
        
        The Split action is visible only if the Recipient field (\[Quote Recipient Group\] Name and \[Quote Line Item Recipient\] Name) is added to the Display Column.
5. Add the Sites tab and component.
    1. Add a new tab, select tab label Custom, and add the custom label Sites.
    2. From the Components list, search for **Recipient Wrapper**.
    3. Drag the component to the Sites tab.
    4. Configure the Display Fields and Organize Fields as needed.
    5. Set the Recipient Type to Site.
6. Click **Save**, and then click **Activate**.