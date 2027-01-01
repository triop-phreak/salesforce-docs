---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a90eff26fcc5583cd9d8715bd681abb419a2a3e12a023c19b2055e02ced338f6
title: Delete Records from a Trending Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_analytics_insurance_delete_trending_dataset_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_analytics_insurance_delete_trending_dataset_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce7aeec3486ddcc8b1af57d27d597285086d42fab559641ef016f271d5154f36
description: You can delete a user, contact, or an account from the Analytics for Insurance trending datasets.
products:
  - Financial Services
release: "264"
---
# Delete Records from a Trending Dataset

You can delete a user, contact, or an account from the Analytics for Insurance trending datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra charge in <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have <span>Financial Services Cloud</span> for Insurance enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d288820e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d288820e66 ">To delete records from datasets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d288820e66 ">CRM Analytics Plus Admin and FSC Analytics Admin</td>

          </tr>
        </tbody>
      </table>

1. In CRM Analytics Studio, click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/analytics/analytics_gear_icon.png) and then select **Data Manager**.
2. Select **Dataflows & Recipes**.
3. Under Dataflows, look for FS\_INS\_GDPR\_Compliance\_Dataflow and then click ![dropdown icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/analytics/analytics_dropdown_icon.png).
4. Select **Edit**.
5. Select the filter node and edit the SAQL filter.
6. To delete a user,
    1. Select the **Filter:DeletedUsersTrending** node.
    2. In the SAQL filter string, replace NA with the username of the record you want to delete.
        
        ![Delete Users](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_filter_deleted_users_trending_node.png)
    3. Save your changes.
7. To delete an account,
    1. Select the **Filter:DeletedAccountsTrending** node.
    2. In the SAQL filter string, replace NA with the ID of the account you want to delete.
        
        ![Delete Accounts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_filter_deleted_accounts_trending_node.png)
    3. Save your changes.
8. To delete a contact,
    1. Select the **Filter:DeletedContactsTrending** node.
    2. In the SAQL filter string, replace NA with the ID of the contact you want to delete.
        
        ![Delete Contacts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_filter_deleted_contacts_trending_node.png)
    3. Save your changes.
9. Click **Run Dataflow**.

After the dataflow run completes, open the FS(INS) - Insurance Policy Trending and FS(INS) - Account Trending datasets and verify if the records are deleted.