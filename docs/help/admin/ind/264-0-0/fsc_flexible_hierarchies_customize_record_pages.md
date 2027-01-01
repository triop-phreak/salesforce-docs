---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10e2fea8f9f27fcb86df95c9491df38016f85e563b53b983f3e3169d1fc35af0
title: Customize Record Pages to View Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_customize_record_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_customize_record_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b14a06019c95af8bfc3a3710e4cfb74e68d397e02303f95b949ed5b3314e298c
description: To show flexible hierarchies by using the Graph view or the Grid view, add the prebuilt component to a record page.
products:
  - Financial Services
release: "264"
---
# Customize Record Pages to View Flexible Hierarchies

To show flexible hierarchies by using the Graph view or the Grid view, add the prebuilt component to a record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d369939e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d369939e68 ">To customize a Lightning record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d369939e68 ">
              <p>Flexible Hierarchy Admin permission set</p>
              <p>AND</p>
              <p>Modify All Data permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application permission</p>
            </td>

          </tr>
        </tbody>
      </table>

A prebuilt component on a flexible hierarchy record page shows hierarchies by default. However, to view hierarchies on other object record pages, follow these steps.

1. From Setup, select **Object Manager**.
2. Select the object that you want to visualize in a hierarchy.
    
    Make sure that the object that you select is defined as a node in at least one of the hierarchy types that you’ve created in your org.
3. Select **Lightning Record Pages**.
4. Click the page name, and then click **Edit**. If necessary, click **New** and create a page.
5. Drag the prebuilt component, Flexible Hierarchy, from the Components panel to the Lightning page canvas location where you want to position the component on the record page.
    
    The Flexible Hierarchy component isn't supported in page layouts with a 1/3 column width.
6. Save your changes.
7. If your page is new, activate the page.