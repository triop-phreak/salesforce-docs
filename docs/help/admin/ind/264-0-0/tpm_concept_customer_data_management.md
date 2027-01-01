---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5a7d78ac663908cfd21c12d197de6f59514d7397a28823bf55581242f3f5486
title: Create and Organize Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_customer_data_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_customer_data_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4cea73d634996225dd8a80569728dbf2b435685c4470a4e32d2429cfcf00741
description: Create a customer record for every retail store, chain, restaurant, wholesaler, or ecommerce entity you run TPM promotions with, then organize related customers into a hierarchy.
products:
  - Consumer Goods
release: "264"
---
# Create and Organize Customers

Create a customer record for every retail store, chain, restaurant, wholesaler, or ecommerce entity you run TPM promotions with, then organize related customers into a hierarchy.

For every entity with whom you have a TPM business relationship, create a customer record. These entities include retail stores, retail chains, restaurants, wholesalers, or ecommerce portals.

These records are typically fetched from ERP systems. However, additional attributes and objects for supplementary data (such as TPM-specific roles and distribution profiles) are maintained in Salesforce.

To easily run promotions at an individual-level as well as headquarter-level, create a customer hierarchy.

- **[Create a Customer Hierarchy](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_customer_hierarchy.htm&release=264.0.0&type=5)**  
    If your customer has multilevel buying groups or chains of retail outlets, create hierarchies that reflect the structure of these groups. Key account managers (KAMs) can plan promotions for the account that’s at the top of the hierarchy and can easily make the promotion available to all the other accounts in the hierarchy. KAMs can run promotions at an account level as well. Also, when you create a hierarchy, KAMs can view the account plans for individual accounts and also for the parent account that shows the aggregated values for all accounts in the hierarchy.
- **[Create Subaccounts](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_sub_accounts.htm&release=264.0.0&type=5)**  
    Create a subaccount and allocate the percentage of an account's promotion volume it's responsible for, so you can track performance below the account level.
- **[Create a Customer Set](https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_create_customer_sets.htm&release=264.0.0&type=5)**  
    Make administration easy by grouping customers into customer sets. For example, to associate a promotion with a large number of customers, create a customer set, and then assign the promotion to the set.
- **[Add a Customer Category Weekday Distribution Share Profiles](https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_add_weekday_distribution_profile.htm&release=264.0.0&type=5)**  
    Create a weekday distribution share profile (WDSP) to split a customer's KPI values across weekdays, with a separate profile for each product category.