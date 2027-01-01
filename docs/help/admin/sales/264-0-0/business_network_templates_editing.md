---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b1caf990ffa29d56229041ff9903d09285af420e7c59020bd0eb3785f68a71a
title: Create and Apply Connection Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/business_network_templates_editing.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.business_network_templates_editing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fba690aa52029295b8d83cedb1b6107f8469f5a3f4a61d39b418355a6f876c1
description: Connection templates let you define objects and fields that can be published to connected organizations. To make publishing easier, assign connection templates to your connections by going to the Connections tab and then the Templates sub-tab. When a connection template is applied to a connection, the object and field rules are applied to that connection.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Create and Apply Connection Templates

Connection templates let you define objects and fields that can be published to connected organizations. To make publishing easier, assign connection templates to your connections by going to the Connections tab and then the Templates sub-tab. When a connection template is applied to a connection, the object and field rules are applied to that connection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90430e85">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90430e85 ">To create, edit, and view connection templates:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90430e85 ">Manage Connections</td>

            </tr>
          </tbody>
        </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Salesforce to Salesforce is scheduled for retirement as of Spring ’27. See [Salesforce to Salesforce Retirement](https://help.salesforce.com/s/articleView?id=005103355&type=1&language=en_US).

There are rules for connection templates.

- Objects and fields that are not already published but are published in the connection template are published.
- Objects and fields that have the same publish or unpublish status as the template are unchanged.
- Objects and fields that are already published but are not published in the connection template are unpublished.

#### See Also

- [Connect with Your Business Partners using Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.partner_survey_setup.htm&release=264.0.0&type=5 "Using Connection Finder, you can find out which business partners use Salesforce. Then, you can invite them to connect with you to share data using Salesforce to Salesforce. From the Connections tab, you can manage your Salesforce to Salesforce connections and connection templates.")

## Create a Connection Template

Connection templates allow you to define object and field publishing rules that can be applied to one or more standard Salesforce to Salesforce connections.

1. Select the Connections tab.
2. Select the Templates subtab.
3. Click **New**.
4. Type a name and an optional description.
5. Select the **Active** checkbox if you want to be able to assign the template to standard connections.
6. Click **Save** to save the template, or click **Save & Add Objects** to add objects to the template.
7. If you clicked **Save & Add Objects**, select the checkboxes next to the objects you want to add, then click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note If you clicked **Save**, you can click **Add/Remove Objects** on the template detail page to add objects.
8. Click **Edit** next to an object you added to the Published Objects related list.
9. Select the fields you want to publish for the object, then click **Save**.
10. Repeat steps 8 and 9 for each object you added to the Published Objects related list.

## Deactivate a Connection Template

You can deactivate a connection template that was previously created.

1. On the Templates subtab, click **Edit** next to the template you want to deactivate. Alternatively, click **Edit** on the template detail page.
2. Deselect the **Active** checkbox.
3. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Only active connection templates can be assigned to connections. If you want to use a template that you had deactivated, you can do so by selecting the **Active** checkbox.

## Assign a Connection Template to a Connection

You can assign connection templates to connections when inviting one or more new connections, or you can assign connection templates to existing connections.

1. Select the Connections tab.
2. Select the Connections subtab.
3. Click the name of the connection you want to assign the template to.
4. Click **Edit**.
5. In the Template field, type the name of the template or click the lookup icon to search for a template.
6. Click **Save**.