---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7950776c27d72304e19b0efa5958a91d71f80da80392e715596476d4ec243898
title: Copy Account Fields to Contact Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_copy_account_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_copy_account_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5a65d605eac1cb5ddfe319c56e50945686ed6d421b4338744f1869cb3c9c9f5
description: To sync account record fields to Account Engagement, copy the fields to related contacts and trigger a sync.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Copy Account Fields to Contact Fields

To sync account record fields to Account Engagement, copy the fields to related contacts and trigger a sync.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77278e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77278e41 ">To create custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77278e41 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Open the Object Manager, select **Contacts**, and then select **Fields & Relationships**.
2. Click **New**.
3. For the data type, select **Formula**, and click **Next**.
4. Enter a field label.
5. Select a formula return type that matches the account field type, and click **Next**.
6. Click the **Advanced Formula** tab.
7. Click **Insert Field**.
8. On the Insert Field screen, navigate to **Contact** | **Account**, select the field you want to sync, and click **Insert**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)
    
    Note For picklist fields, add the TEXT function. For example, the picklist field Account.CRM\_System\_\_c looks like TEXT(Account.CRM\_System\_\_c ).
9. Click **Next**.
10. Set field-level security, and click **Next**.
11. Select on which page layouts you want the field to appear.
12. Save the field.

Updating this field doesn’t trigger a prospect record sync or change the last updated timestamp, because it’s a copy of the account field. Account updates sync as part of a separate process.