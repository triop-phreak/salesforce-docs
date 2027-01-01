---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62bc67ef3a2b9a4b79bea4483ee7f1fd98405b510242b959a5a179735908a112
title: Guidelines for Working with Service Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_contracts_creating.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_contracts_creating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a66b023ad00b1ddf6b929e6ac9380ac256b0fd17d15151f606d79622c8cb3ae3
description: Service contracts are agreements between you and your customers for a type of customer support. Learn how to perform basic actions on service contracts.
products:
  - Service Cloud
release: "264"
---
# Guidelines for Working with Service Contracts

Service contracts are agreements between you and your customers for a type of customer support. Learn how to perform basic actions on service contracts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139119e58">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139119e58 ">To view service contracts:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139119e58 ">Read on service contracts</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139119e58 ">To edit service contracts:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139119e58 ">Edit on service contracts</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139119e58 ">To create or clone service contracts:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139119e58 ">Create on service contracts</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139119e58 ">To delete service contracts:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139119e58 ">Delete on service contracts</td>

        </tr>
      </tbody>
    </table>

Viewing Service Contracts

View service contracts from the Service Contracts tab or on the Service Contracts related list on accounts and contacts. To view a service contract’s details, click the service contract name. You can see associated entitlements, contract line items, field update history, and more.

The Service Contracts related list on an account or contact shows all the service contacts associated with that item.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip If service contracts have been set up in the console, click the Console tab to find, view, and edit service contracts and their associated records in one place.

Creating Service Contracts

You can create and edit service contracts from:

- The Service Contracts tab
- The Service Contracts related list on accounts and contacts

We recommend linking each service contract to an account in Salesforce. Then, you can create entitlements on the service contract and assign the entitlements to contacts associated with the account.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip

- Click **Clone** on a service contract to quickly create a new service contract from an existing one.
- Use the Parent Service Contract field and Child Service Contracts related list to make one service contract the parent of another. This helps you represent complex contracts.
- Entitlements reflect terms in a service contract, and a service contract may be associated with multiple entitlements. Link an entitlement to a service contract via the Entitlements related list on the service contract or the Service Contract lookup field on the entitlement.

Deleting Service Contracts

You can delete service contracts from the service contract’s detail page or the Service Contracts related list.

Deleting a service contract moves it to the Recycle Bin. Any notes, attachments, activities, or contract line items associated with the service contract are also deleted. If you undelete the service contract, the associated items are undeleted.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note

- You can’t delete service contracts with active or expired entitlements. If you want to delete a service contract with entitlements—for instance, because there’s a problem with the service contract—add its entitlements to another service contract first, then delete it.
- If you delete a service contract with both a parent service contract and child service contract(s), keep in mind that its parent and children will no longer be linked in a service contract hierarchy.

Sharing Service Contracts

You can use sharing rules to grant extra access to service contracts beyond what your organization’s default sharing model allows. However, you can’t make the sharing model more restrictive than the default model.

To see who has access to a service contract, click **Sharing** on the service contract’s detail page. This takes you to the sharing detail page. There, you can:

- View a list of who has access to the service contract.
- Click **Add** to grant access to the record for other users, groups, roles, or territories. You can only share service contracts with users who have the “Read” permission on service contracts.
- Create, edit, and delete manual sharing rules.
- Define a custom view to filter the list of users with access to the service contract.

Transferring Service Contracts Between Users

You may need to transfer multiple service contracts to a user. To do this, click the Service Contracts tab and click **Transfer Service Contracts** in the Tools section.

#### See Also

- [Work with Service Contracts](https://help.salesforce.com/s/articleView?id=service.service_contracts_overview.htm&release=264.0.0&type=5 "Service contracts are an advanced entitlement feature that help you track your customer support agreements. Learn how to create and manage service contracts.")
- [Service Contract Fields](https://help.salesforce.com/s/articleView?id=service.service_contracts_fields.htm&release=264.0.0&type=5 "Service contracts have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.")