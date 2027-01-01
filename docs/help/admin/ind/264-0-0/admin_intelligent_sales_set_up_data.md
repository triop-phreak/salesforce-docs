---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e8b3915a97b10f610105055d08f589326e0d794249fb6aa1a1bb218944bd3f6
title: Set Up Data for Intelligent Sales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_intelligent_sales_set_up_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_set_up_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ac26f7f3545af198d30eb10ea711fa0bd8bbff5e74bd72ef5a9beabfe66c915
description: To help your users get the most out of Intelligent Sales, make sure that your Salesforce org is set up with the right data.
products:
  - Life Sciences
release: "264"
---
# Set Up Data for Intelligent Sales

To help your users get the most out of Intelligent Sales, make sure that your Salesforce org is set up with the right data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Capabilities of Intelligent Sales such as projecting product shortfalls, and creating and executing site visits, among others, help your MedTech sales team only if the right data is in the right object. For instance, make sure that your entries in objects like Location, Product Item, and Product Fulfillment Location have the right attributes.

1. **[Set Up Work Types for Visits](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_work_types.htm&release=264.0.0&type=5)**  
    Use work type records to create visit types. Work types determine the kind of visits that are created using the New Visit Flow on the Intelligent Sales home page. You can create work types for surgical case visits, cycle count visits, or blind cycle count visits. The work type used to create a visit also determines whether that visit is factored into product shortfall projections.
2. **[Set Up Your Accounts, Contacts, and Locations](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_accounts.htm&release=264.0.0&type=5)**  
    The hospital accounts your organization deals with is the first set of information you add to the Intelligent Sales data model. After you add an account, you add contacts your reps meet with when they visit that account. Then you can add the accounts’ locations.
3. **[Set Up Your Products and Inventories](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_products.htm&release=264.0.0&type=5)**  
    Records in the Product object define your products. Product inventories are stored in the Product Item object. The Product Fulfillment Location object associates sales reps with the inventories they own and accounts they’re responsible for.
4. **[Set Up Visit Tasks and Action Plan Templates for Cycle Counts](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_apt_cc.htm&release=264.0.0&type=5)**  
    Action plan templates define the sets of tasks that your sales reps perform during visits. Our system automatically creates visit tasks for scheduled cycle count visits using the details you define in these action plan templates.
5. **[Set Up Action Plan Templates for Surgical Case Visits](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_visit_types.htm&release=264.0.0&type=5)**  
    Action plan templates define the sets of tasks your sales reps perform during visits. Our system automatically creates Assessment Task records for scheduled surgical case visits using the details you define in these action plan templates. Action plan templates created for surgical case visits use flows as visit tasks for your sales reps.
6. **[Register and Authorize Patient Product Orders Faster with Flows](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_flows.htm&release=264.0.0&type=5)**  
    Salesforce provides two pre-built flows with Intelligent sales to make surgical visits easier. The Patient Registration and Order Authorization flows are both compatible with Intelligent Sales, and helps perform two assessment tasks that are common in surgical visits.