---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0c2151c25ee1e499cb5accc47071c6b0028538ed08b9307e7bf68e9b2fb4d87
title: Enable Actionable Relationship Center in Communications Service Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enable_actionable_relationship_center_in_communications_cloud_agent_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enable_actionable_relationship_center_in_communications_cloud_agent_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1454d5e74e85ab66cef40489f781a5f577aa67513b4c243fcfacc1b54980ba7
description: Use Actionable Relationship Center (ARC) to view the relationships of your customers in an easy-to-navigate graph. ARC helps you understand the relationships among people and businesses by presenting them in interactive components. With ARC, you can easily visualize your customer's details such as assets, contacts, service accounts, and billing account.
products:
  - Communications
release: "264"
---
# Enable Actionable Relationship Center in Communications Service Console

Use Actionable Relationship Center (ARC) to view the relationships of your customers in an easy-to-navigate graph. ARC helps you understand the relationships among people and businesses by presenting them in interactive components. With ARC, you can easily visualize your customer's details such as assets, contacts, service accounts, and billing account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83978e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83978e71 ">To enable Actionable Relationship Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83978e71 ">
              <p>Business Process For Communication </p>
              <p>AND</p>
              <p>Industry Service
                Excellence</p>
              <p>AND</p>
              <p>Service Console for Communications</p>
              <p>AND</p>
              <p>Omnistudio
                Admin</p>
              <p>AND</p>
              <p>Omnistudio User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">ARC Access</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Actionable Relationship Center and select it.
2. Click **New Relationship Graph**.
3. In the Default Templates section, select **Custom Hierarchy**, and click **Create Graph**.
4. Enter the label and developer name, and select the graph type.
5. Modify the graph based on your requirements.
6. Save your changes.
    
    The graph shows the child accounts.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note To show a particular child account, create a record type for the child account on the Account object. Select the child account node, and then click **Filters** in the Properties section. Select **Account Record Type** as the field, and enter a record type name as the value.
7. From the App Launcher, find and select **Communications Service Console**.
8. Open any account page.
9. From the Setup menu, select **Edit Page**.
    
    The account page opens in the Lightning App Builder.
10. Select the **Overview** tab.
11. Search for ARC under Components, and drag **ARC Relationship Graph** to the Overview tab.
12. On the Overview tab, click the **ARC Relationship Graph** component, and enter the name of the graph that you created.
13. Save and activate your changes.
14. On the App Default tab, select **Communications Service Console**, and then click **Next**.
15. Save your changes.

#### See Also

- [Actionable Relationship Center (ARC)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_overview.htm&language=en_US)