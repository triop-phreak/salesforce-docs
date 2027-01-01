---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e26f825c05b271bb431f73303ebf571f7d72844e1095243d1286fa2d3750b158
title: Proactive Asset Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/fs_pas_next_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd7d7c1b21f94cbedbce96018c820da75592884c19afa61a1f7195b026a59127
description: Move beyond reactive repairs and embrace a predictive approach to asset maintenance. Proactive Asset Service combines the power of Data Cloud, Tableau, and Service Cloud to give your service teams actionable insights into asset health. By monitoring an asset's age, usage, and maintenance history, the solution calculates an overall health score that allows your team to anticipate issues and address them before they lead to costly downtime, improving efficiency and reducing costs.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Proactive Asset Service

Move beyond reactive repairs and embrace a predictive approach to asset maintenance. Proactive Asset Service combines the power of Data Cloud, Tableau, and Service Cloud to give your service teams actionable insights into asset health. By monitoring an asset's age, usage, and maintenance history, the solution calculates an overall health score that allows your team to anticipate issues and address them before they lead to costly downtime, improving efficiency and reducing costs.

## Prerequisites and Requirements

Before you begin the setup, make sure you have the correct licenses, permissions, and settings in place.

- Editions: Available in Enterprise and Unlimited Editions.
- Experience: Available in Lightning Experience only.
- Licenses: Your org must have the following add-on licenses:
    - Proactive Asset Service
    - Field Service
    - Entitlements

- Permissions: Users will need the following permission sets:
    - Data Cloud Admin to manage Data Cloud.
    - Service Cloud User to manage Service Cloud.
    - Tableau Next Limited Consumer to view dashboards.

- System Settings:
    
    - The Data Cloud integration for Tableau Next must be enabled.
    - The associated features must be configured with existing data to populate the dashboards.

## Considerations

- Data Space Sharing: Sharing data spaces between two organizations isn’t compatible with this feature.
- App Installation Requirements:
    - Home Org: The home organization's administrator must install the app using only their specific data space.
    - Companion Orgs: Administrators of companion organizations must install the app within their respective companion organizations.
        
        Prerequisite for Companion Org App Installation: Companion organization administrators must not attempt to install the app until the home organization's administrator has established the data stream for companion organization data spaces within the home organization. Installation attempts made before this prerequisite is met will fail due to the unavailability of DMO objects.

- **[Proactive Asset Service Setup](https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_setup.htm&release=264.0.0&type=5)**  
    Use the Proactive Asset Service Setup page to walk through the steps for Data Cloud prerequisites, installation prerequisites, and then install Proactive Asset Service.