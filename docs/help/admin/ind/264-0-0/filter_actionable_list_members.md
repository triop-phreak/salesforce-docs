---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 393602caf78a07b13faf82aaf2d6a5dfb05a4832447f102f595b17f7a458d121
title: Filter Actionable List Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/filter_actionable_list_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.filter_actionable_list_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ede2d4615d52e8de37017f28f182f1563295d43548dac2eeb2ae892dc9dcd3ad
description: Apply filters to narrow down the list of actionable list members or prospects and assign them to agents easily.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Filter Actionable List Members

Apply filters to narrow down the list of actionable list members or prospects and assign them to agents easily.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.actionable_list_members_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Actionable List Members in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11542e78">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11542e78 ">To filter actionable list members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11542e78 ">Actionable Segmentation permission set</td>

          </tr>
        </tbody>
      </table>

The default Record Status filter shows only the active actionable list member records. This filter hides the suppressed and inactive actionable list member records. To view all records, select the All Records option in the filter. To view inactive records, select the All Records option and then add a filter that shows the records where the value of the Record Status field is equal to inactive. You can add up to five filters. The filters persist until you close or refresh a browser tab that contains the filters.

1. From the Actionable List Members component, click ![Filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/actionable_list_members_filter_icon.png).
    
    The Filters panel appears.
2. To enter a filter criterion, click **Add Filter**.
    
    A new filter section is added to the Filters panel. A window containing the Field, Operator, and Value fields opens.
3. Select a field.
    
    The options that you see depend on the field that you want to filter with and the operator that you choose.
4. Select an operator, such as Equals and Starts With.
5. In Value, make a selection or enter a value.
6. Click **Done**.
7. Apply the filter.
    
    You can apply filters on search results also.
    
    The list shows records based on the filter criteria. The header shows the applied filters.
8. To edit a filter, select the filter and modify the filter criteria.
9. To remove all filters, click **Remove All**.
10. To remove one filter, click ![Cross icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/actionable_list_members_cross_icon.png) for the filter.
11. If no records match your filter criteria, to remove the applied filters, in the Actionable List Members section, click **Remove Filters**.
12. To close the Filters panel, click ![Filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/actionable_list_members_filter_icon.png), ![Cross icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/actionable_list_members_cross_icon.png), or **Cancel**.

- **[Filter Operators](https://help.salesforce.com/s/articleView?id=ind.actionable_list_members_filter_operators_reference.htm&release=264.0.0&type=5)**  
    The operator in a filter is like the verb in a sentence. Operators specify how filter criteria relate to each other. Refer to this list of filter operators when setting filters on actionable list members or prospects.