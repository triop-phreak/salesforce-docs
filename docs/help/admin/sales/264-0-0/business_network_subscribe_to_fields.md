---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02e9618baeb18e22974f65fdf871d5a692cc02f85a46aca3ba503772ba5fabd6
title: Subscribe to Fields in Salesforce to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/business_network_subscribe_to_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.business_network_subscribe_to_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea8039a9187afcf91b643f2afdb7a3e3ce4f59cf6152efb6a896b58511476187
description: When you accept an invitation from a business partner to join Salesforce to Salesforce, you can subscribe to fields that your business partner has published and map those fields to your fields. When your business partner updates the fields on a record that you’re sharing, the fields will be updated on the shared record in your organization.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Subscribe to Fields in Salesforce to Salesforce

When you accept an invitation from a business partner to join Salesforce to Salesforce, you can subscribe to fields that your business partner has published and map those fields to your fields. When your business partner updates the fields on a record that you’re sharing, the fields will be updated on the shared record in your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88875e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88875e81 ">To subscribe to published fields :</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88875e81 ">Manage Connections</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Salesforce to Salesforce is scheduled for retirement as of Spring ’27. See [Salesforce to Salesforce Retirement](https://help.salesforce.com/s/articleView?id=005103355&type=1&language=en_US).

Before subscribing to fields, see [Best Practices for Mapping Fields in Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.business_network_mapping_best_practices.htm&release=264.0.0&type=5 "When you subscribe to a field in Salesforce to Salesforce, you map it to a field in your org. This mapping syncs updates between the fields for all shared records. Before you map fields, look at these important best practices.").

To map fields on a subscribed object:

1. Click the Connections tab.
2. Click the name of the connection you want to modify.
3. In the Subscribed Objects related list, click **Edit** next to an object.
4. Map your business partner's published fields to your organization's fields by choosing the appropriate field in the drop-down list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note Fields can only be mapped to fields with the same data type, length (for text and numeric fields) and decimal places (for numeric fields), so the drop-down list only shows fields with the correct data type. You can see the data type details of a published field by hovering your mouse over the information icon next to the field. Select \--None-- if you don’t want to populate any of your fields with the data from a published field.
5. If the field is a picklist, click **Edit Values** to map each published picklist value to a picklist value in your organization.
6. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Changes to field mappings and picklist values may not show up in your business partner's organization for up to 15 minutes while Salesforce refreshes the cache. This cache enables us to support larger transaction volumes and reduce the number of API calls that count against your organization's limits.

#### See Also

- [Publish Fields in Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.business_network_publish_fields.htm&release=264.0.0&type=5 "Once you publish an object, you can select which individual fields on that object are published. For standard objects that are published, a default set of fields is automatically published.")