---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76423cdae820cd576a699dfabcf8619a26f1e5feba54511de83f09a352aabf04
title: Set Up WideOrbit WO Traffic Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_wide_orbit_integration_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_wide_orbit_integration_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c3867315c5e207f6bf4b76400b1b84702827b757cb578fc12466525875a7afb
description: Before your sales team can sync advertiser and agency data between Salesforce and WO Traffic by using MuleSoft Direct, admins must complete a set of prerequisites.
products:
  - Media
release: "264"
---
# Set Up WideOrbit WO Traffic Integration

Before your sales team can sync advertiser and agency data between Salesforce and WO Traffic by using MuleSoft Direct, admins must complete a set of prerequisites.

- **[Enable Data Sync for Active Advertisers and Agencies](https://help.salesforce.com/s/articleView?id=ind.media_wide_orbit_integration_setup_custom_field.htm&release=264.0.0&type=5)**  
    Create a custom field of the type picklist on the Account object to enable sales reps to mark advertiser and agency accounts that are active. With the new picklist field, system integrators can ensure that account data for only the active advertisers and agencies is synced from Salesforce to WO Traffic.
- **[Ways to Integrate Media Cloud with WideOrbit WO Traffic](https://help.salesforce.com/s/articleView?id=ind.media_wide_orbit_integration_setup_ways.htm&release=264.0.0&type=5)**  
    Salesforce provides two ways in which publishers can connect their Salesforce instance with their WideOrbit WO Traffic instance. If your company has an instance of MuleSoft, you can connect Media Cloud with WO Traffic by using the prebuilt Media External Account WideOrbit Integrations API MuleSoft app. Or, use business APIs to send data from Salesforce to WO Traffic and receive data from WO Traffic.