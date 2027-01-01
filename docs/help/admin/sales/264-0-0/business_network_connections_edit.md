---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d132db6dead9acfad6a2e44719f33c551b4333bff97496b2f3c09663e20f76a
title: Manage Salesforce to Salesforce Connections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/business_network_connections_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.business_network_connections_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28804255666ca6bc85083d1cf5ae9d65da8044e94f4bc722fcd494716209844a
description: From the Connections tab, you can manage your Salesforce to Salesforce connections and connection templates. Connections include everyone that you have invited, whether they have accepted, declined, or have not yet responded, as well as all the invitations you have received. Recent connections are automatically displayed on the Connections sub-tab.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Manage Salesforce to Salesforce Connections

From the Connections tab, you can manage your Salesforce to Salesforce connections and connection templates. Connections include everyone that you have invited, whether they have accepted, declined, or have not yet responded, as well as all the invitations you have received. Recent connections are automatically displayed on the Connections sub-tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95413e81">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95413e81 ">To manage connections:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95413e81 ">Manage Connections</td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Salesforce to Salesforce is scheduled for retirement as of Spring ’27. See [Salesforce to Salesforce Retirement](https://help.salesforce.com/s/articleView?id=005103355&type=1&language=en_US).

From the connection detail page, you can:

Accept an Invitation

If a business partner has sent you an invitation to connect using Salesforce to Salesforce, click **Accept** to accept the invitation. After you accept the invitation, you can subscribe to objects that the connection has published and begin sharing objects with the connection using the Published Objects and Subscribed Objects related lists on a connection detail page.

Cancel an Invitation

If an invitation you sent hasn’t been accepted, you can cancel the invitation by clicking **Cancel Invitation**. If your partner hasn’t received the invitation, click **Resend** to send it again.

Deactivate Connections

If you have created a connection with a business partner and you no longer wish to use the connection, click **Deactivate**. If a connection is deactivated, you can still view and update records that your connection shared with you, but updates you make won’t be sent to your connection. If you sent records to your connection that they didn’t accept, the records are removed from their organization, and vice versa.

Edit Connections

When displaying the connection, you can modify the connection by editing the connection details. To change the objects published to a connection, click **Publish/Unpublish**, or to use a connection template, click **Edit** and select an active template. To edit the published fields on an object, click **Edit** next to the object. To change the objects you’re subscribed to, click **Subscribe/Unsubscribe**.

View Connection History

You can view a detailed history of the connection in the Connection History related list of the connection detail page. To export the connection history, select **Download connection history (csv)**. This lets you download a comma-separated values file that includes the following information:

- Connection status changes
- Changes to which account is associated with the connection
- Changes to which contact is associated with the connection
- Connection owner changes
- Changes to published fields
- Email communications sent to your business partners
- Errors related to validation rules and Apex triggers with validation rules resulting from:
    
    - Records manually accepted
    - Records automatically accepted
    - Records updated by Connection User
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note System errors, for example, code errors, aren’t logged in the Connection History.

#### See Also

- [Connect with Your Business Partners using Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.partner_survey_setup.htm&release=264.0.0&type=5 "Using Connection Finder, you can find out which business partners use Salesforce. Then, you can invite them to connect with you to share data using Salesforce to Salesforce. From the Connections tab, you can manage your Salesforce to Salesforce connections and connection templates.")