---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37e4adb98cf918c55b4a59b3642db4a53a73ad50ba134f410d49ca41d332eead
title: Multi-Org Account Configuration in Marketing Cloud Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_multi_org_account_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_multi_org_account_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdd48413846887277e6687d9016ad58e7cb758bee8c71d8ff6a913608bff811a
description: Multi-Org is an Enterprise 2.0 account configuration. This configuration allows individual Marketing Cloud Engagement business units to connect with a single Salesforce org, independent of the parent account or other business units. Using Marketing Cloud Connect for Marketing Cloud Engagement, this configuration includes two setup scenarios.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Multi-Org Account Configuration in Marketing Cloud Connect

Multi-Org is an Enterprise 2.0 account configuration. This configuration allows individual Marketing Cloud Engagement business units to connect with a single Salesforce org, independent of the parent account or other business units. Using Marketing Cloud Connect for Marketing Cloud Engagement, this configuration includes two setup scenarios.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_important.png)

Important Multi-org configuration isn’t compatible with Government Cloud. Government Cloud accounts require a 1:1 relationship.

- Multiple business units connected to multiple orgs.
    
    We support up to 5 business units to the same Salesforce system user in a multi-org environment. If you use more than 5 business units, service can be degraded and can negatively impact the servers. If you must connect more than 5 business units, designate additional system users.
- Multiple business units connected to a single org.

Multi-Org is available for Enterprise 2.0 accounts. It requires Connected App Authentication and Custom Profile Centers. Not sure what type of account you have? Review Engagement editions for more information.

These best practices are recommended when configuring multi-org.

- Control access to the All Subscribers list.
    
    The All Subscribers list is a comprehensive list of all subscribers, even in a multi-org account. To prevent users from seeing subscribers outside of an org they can access, remove non-admin users’ access to All Subscribers and use Subscriber Business Unit Filters.
- Plan your business unit and user connections.
    
    While disconnecting accounts is supported, plan your Salesforce org to Engagement business unit and user connections carefully before implementation.
- Use dedicated API users.
    
    Assign each connected business unit a dedicated API user to reduce confusion after connecting. If multiple business units are connected to the same Salesforce org, use a shared API User.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_warning.png)

Warning If you use Synchronized Data Sources with multi-org configuration, when you disconnect a business unit from Sales or Service Cloud, synchronized data extension names can change. To ensure that they continue working, update query activities that reference those synchronized data extensions.

#### See Also

- [Business Units in Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mc_es_business_units.htm&language=en_US)
- [Profile Center Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mc_es_profile_center.htm&language=en_US)
- [Enterprise 1.0 Overview](https://help.salesforce.com/s/articleView?id=mktg.mc_es_enterprise_overview.htm&language=en_US)