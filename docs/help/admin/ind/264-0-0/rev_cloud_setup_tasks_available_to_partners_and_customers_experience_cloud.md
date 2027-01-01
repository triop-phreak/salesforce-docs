---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97297819fd9bbe1f38993c6c8b661330d61ec58bc262aafe407d317d992484e5
title: Give Partner Community and Customer Community Users Access to Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_setup_tasks_available_to_partners_and_customers_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_setup_tasks_available_to_partners_and_customers_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bc4664844b79662a8516310ef1838123c3160b6e74d0a9d8be5ec0ad1b87f54
description: Give your partners and customers self-service access to quotes, orders, pricing, billing, and usage data by setting up Revenue Cloud on an Experience Cloud site built for the Partner Community and Customer Community Plus licenses.
products:
  - Revenue Cloud
release: "264"
---
# Give Partner Community and Customer Community Users Access to Revenue Cloud

Give your partners and customers self-service access to quotes, orders, pricing, billing, and usage data by setting up Revenue Cloud on an Experience Cloud site built for the Partner Community and Customer Community Plus licenses.

Extend Revenue Cloud to Partner Community and Customer Community Plus users by creating a custom permission set tailored to their licenses. Use this guidance to identify the required user permissions, object permissions, and field permissions. It also clarifies which capabilities require a Revenue Cloud Advanced (RCA) license and which require a Revenue Cloud Billing (RCB) license.

Your customers and partners perform tasks in Revenue Cloud by using Experience Cloud sites or by accessing APIs. For various Revenue Cloud functional areas, learn about the required permission set licenses, supported Experience Cloud templates, and supported tasks for partners and customers.

- **[RCA vs. RCB: Which license do you need?](https://help.salesforce.com/s/articleView?id=ind.rev_setup_rca_vs__rcb_which_license_do_you_need.htm&release=264.0.0&type=5)**  
    Revenue Cloud is sold as two separate licenses: Revenue Cloud Advanced (RCA) and Revenue Cloud Billing (RCB). Build your permission set to include only the modules covered by the licenses your customer has purchased.
- **[Permission Set Licenses for Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_setup_permission_set_licenses_for_experience_cloud_site_users.htm&release=264.0.0&type=5)**  
    To provide customers and partners access to Revenue Cloud functional areas from Experience Cloud sites, assign the necessary permission set licenses or permission sets.
- **[Supported Experience Cloud Templates](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_setup_supported_experience_cloud_templates.htm&release=264.0.0&type=5)**  
    Create Experience Cloud sites by using one of the supported templates and then add Revenue Cloud object pages and components to them.
- **[Prepare to Set Up Partner and Customer Access](https://help.salesforce.com/s/articleView?id=ind.rev_exp_prepare_to_set_up_partner_access.htm&release=264.0.0&type=5)**  
    Before you configure partner or customer access to Revenue Cloud, verify your licenses and define the scope of access your external users need:
- **[System Permissions for Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_exp_system_permissions_for_revenue_cloud.htm&release=264.0.0&type=5)**  
    Use this reference when creating custom permission sets for Revenue Cloud. The tables list the required system permissions grouped by module and tagged by license. Configure only the modules covered by your org's purchased licenses.
- **[Object and Field Permissions for Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_exp_object_and_field_permissions_for_revenue_cloud.htm&release=264.0.0&type=5)**  
    Use this reference when creating custom permission sets for Revenue Cloud. The tables list the required object and field-level permissions grouped by module and tagged by license. Unless noted otherwise, grant Read access to all fields on each object.
- **[Feature-Specific Setup Requirements](https://help.salesforce.com/s/articleView?id=ind.rev_exp_feature_specific_setup_requirements.htm&release=264.0.0&type=5)**  
    Review the permissions, sharing settings, and access configurations required to support specific Revenue Cloud features in your Experience Cloud site.
- **[Revenue Cloud Tasks for Experience Cloud](https://help.salesforce.com/s/articleView?id=ind.revenue_experience_cloud_tasks.htm&release=264.0.0&type=5)**  
    Explore all Revenue Cloud tasks and the licenses with which these tasks are available.
- **[Transaction Management Tasks Supported on LWR Sites](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_setup_transaction_management_tasks_supported_on_lwr_sites.htm&release=264.0.0&type=5)**  
    Explore the Transaction Management tasks that are available on Lightning Web Runtime (LWR) sites for users with the Customer Community Plus license. Learn about the additional customizations required for some of these tasks.
- **[Deployment Considerations for External User Access](https://help.salesforce.com/s/articleView?id=ind.rev_exp_considerations_for_partner_and_customer_access.htm&release=264.0.0&type=5)**  
    Review these considerations before rolling out Partner Community or Customer Community Plus access to Revenue Cloud.