---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3328e23d4a55363a70d476b2d87eeb29c782b6663cf0bdf46b0ba0c55eafed36
title: Create Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_customer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_customer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d5e191ccf9fc266f3c679bcb283129bfe372db22f8bfd783aca9645d111f4d8
description: After importing account data from an Enterprise Resource Planning (ERP) system, create additional accounts.
products:
  - Consumer Goods
release: "264"
---
# Create Accounts

After importing account data from an Enterprise Resource Planning (ERP) system, create additional accounts.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note

If you use the Consumer Goods Cloud Enhanced Platform Data Model, or you aren't sure which data model your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38137e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e73 ">To create accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e73 ">
              <p>CGCloud Business Admin OR CGCloud Retail Business Admin</p>
              <p>OR</p>
              <p>CGCloud Supervisor OR
                CGCloud Retail Supervisor User</p>
              <p>OR</p>
              <p>CGCloud Sales User OR CGCloud Retail Sales
                User</p>
              <p>OR</p>
              <p style="margin-bottom:0;">CGCloud Sales Support</p>
            </td>

          </tr>
        </tbody>
      </table>

You can store these details in account records with basic account data, such as name and address:

- Customer Visit Setting: Configurations used for automatic call planning.
- Managers: Assigned users who visit an account based on calls planned.
- Contacts: Point of contact for an account.
- Customer Trade Organization Hierarchies: To build a trade org hierarchy.
- Customer Relationships: Wholesalers, payers, and delivery recipients for an account.
- Related Customer Relationships: Customers who are related to your customers.
- Org Units: Org units of a customer.
- Customer Conditions: Conditions with customer reference.
- Customer Extensions: Relationship between different user roles and customers.

1. From the App Launcher, find and select **Accounts**, and then click **New**.
2. Provide these details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38137e170">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38137e173">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d38137e170 d38137e173 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e170 ">Account Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e173 ">Name of a customer.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e170 ">Account Owner</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e173 ">User responsible for a customer.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e170 ">Customer Number</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e173 ">Unique identifier of a customer.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e170 ">Customer Template</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e173 ">Template used to create a customer.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e170 ">Parent Account</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e173 ">
                  <p>Name of the parent customer.</p>
                  <p style="margin-bottom:0;">The sales org of the parent account and the customer
                    template must be the same.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e170 ">Name 2</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e173 ">Another name for a customer.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e170 ">Operating Hours</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e173 ">Availability of a customer.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e170 ">External Id</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38137e173 ">Identification for external account record.</td>

              </tr>
            </tbody>
          </table>
3. Enter the address and communication details, and then save your changes.

- **[Add Contacts](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_contacts.htm&release=264.0.0&type=5)**  
    Contacts store customer information. The relation between contact and customer is stored as Customer data.
- **[Add Customer Managers](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_customer_manager.htm&release=264.0.0&type=5)**  
    Customer Manager stores information about users who plan visits for an account.
- **[Add Customer Relationships](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_customer_relationships.htm&release=264.0.0&type=5)**  
    A customer can have multiple relationships. For example, customers who receive goods ordered by a primary customer can be the customer's Delivery Recipient. And customers who pay the invoice can be the primary customer's Payer. But only one customer can be the primary customer's main customer. For example, a primary customer can have multiple wholesalers, but only one wholesaler can be the main wholesaler. All relationships have validity periods.
- **[Add Related Customer's Relationships](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_related_customer_relationship.htm&release=264.0.0&type=5)**  
    Add information about relationships for your related customer. For example, if you've a payer, add information about the other accounts that your payer is related to.
- **[Create Customer Trade Org Hierarchies](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_customer_trade_org_hierarchies.htm&release=264.0.0&type=5)**  
    Create customer trade org hierarchies to better manage accounts.
- **[Add Customer Org Units](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_org_unit.htm&release=264.0.0&type=5)**  
    Create a relationship between an org unit and a customer.
- **[Add Customer Visit Settings](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_customer_visit_setting.htm&release=264.0.0&type=5)**  
    Customer visit settings are used for automatic visit planning.
- **[Add Customer Extensions](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_customer_extensions.htm&release=264.0.0&type=5)**  
    To display customers on mobile devices, add the Account Extension data record to a customer. Each extension can have multiple roles.
- **[Create Listing Classifications](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_listing_classification.htm&release=264.0.0&type=5)**  
    Create listing classifications to let users define listing modules for an account for each category in the customer data.