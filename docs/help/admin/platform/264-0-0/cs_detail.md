---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2034f0c7e8b2f849e049a871bef5a83c0bbe2e4b501d4f76094e3a1593bf48b5
title: View and Edit Custom Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/cs_detail.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.cs_detail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 695c31d44df5d603928a25495b3cf3f23fa6843e719ace4c9028585f67889ad3
description: After you create a custom setting, you can view the details of the custom setting, manage the custom setting, and add fields.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# View and Edit Custom Settings

After you create a custom setting, you can view the details of the custom setting, manage the custom setting, and add fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Developer</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Database.com</strong> Editions.
              </p>
              <p style="margin-bottom:0;">Packages aren’t
                available in <strong>Database.com</strong>.</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d213364e87">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213364e87 ">To manage, create, edit, and delete custom settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213364e87 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

From Setup, enter Custom Settings in the Quick Find box, then select **Custom Settings**, then click the name of the custom setting you'd like to view. While viewing a custom setting, you can:

- To change a custom setting, click **Edit**.
- To delete a custom setting, click **Delete**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note A ![Managed - Installed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/icoManagedInstalled.gif) icon indicates that the custom setting is in an installed managed package. You can’t edit or delete a protected custom setting installed from a managed package.
- To add data to a custom setting, click **Manage**.
- To add fields and data to the custom setting, click **New**.

#### See Also

- [Create Custom Settings Records](https://help.salesforce.com/s/articleView?id=platform.cs_add_data.htm&release=264.0.0&type=5 "After you define your custom settings and add fields, you can populate the fields with data.")
- [Add Custom Settings Fields](https://help.salesforce.com/s/articleView?id=platform.cs_add_fields.htm&release=264.0.0&type=5 "After you define custom settings, add fields to them. The custom fields contain the data used by the custom setting.")