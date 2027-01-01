---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bea03715d24012f856555ee9402957d64947f2355832ac51005b07a52c736f8b
title: Set Up Sharing Sets for Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_set_up_sharing_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_sharing_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5531cf44537abe1494b112eba104177a1211a78ecd4939866c0273125b5b44e6
description: Create a sharing set to give your Financial Services Client Portal users access to records that are relevant for using the financial service processes. A sharing set grants portal users access to a record associated with an account or contact that matches the user’s account or contact. You can grant access to records through access mapping, which defines access for each object in the sharing set.
products:
  - Financial Services
release: "264"
---
# Set Up Sharing Sets for Service Processes

Create a sharing set to give your Financial Services Client Portal users access to records that are relevant for using the financial service processes. A sharing set grants portal users access to a record associated with an account or contact that matches the user’s account or contact. You can grant access to records through access mapping, which defines access for each object in the sharing set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d358347e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d358347e69 ">To create or update sharing sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d358347e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Settings**.
2. In the Sharing Sets related list, click **New**.
3. Enter a label for the sharing set.
4. In the Select Profiles section, select your cloned community user profile and click **Add**.
5. Under Select Objects, select **Account-Account Relationship**, **Case**, **Financial Account**, and **User**, and then click **Add**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Configuring the access for the Financial Account Transaction object in the sharing set is required only for those service processes, which need access to customer’s financial transaction details. For example, the Fee Reversal service process.
6. In the Configure Access section, next to each object, click **Set Up** and configure access for the objects as shown in this table.
    
      
    | OBJECT | ACCESS DETERMINED BY | ACCESS LEVEL |
    | --- | --- | --- |
    | Account-Account Relationship | User:Account = Account-Account Relationship:Owner.Account | Read Only |
    | Case | User:Account = Case:Owner.Account | Read/Write |
    | Dispute | User:Account = Dispute:Case.Account | Read/Write |
    | Financial Account | User:Contact.Account = Financial Account:FinServ\_\_PrimaryOwner\_\_c | Read Only |
    | Financial Account Transaction | User:Account = Financial Account Transaction:FinServ\_\_FinancialAccount\_\_c.FinServ\_\_PrimaryOwner\_\_c | Read Only |
    | Service Catalog Request | User:Account = Service Catalog Request:Case.Account | Read Only |
    | User | User:Account = User:Account | Read Only |
7. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note When a customer community user initiates the service processes from the Financial Services Client Portal, only the financial accounts for which the user is a primary owner are shown.