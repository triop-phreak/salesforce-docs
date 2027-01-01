---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96698141f74d935b5778b41ef79e2be34a441c570e34b126b2126a9277d80dfd
title: What’s New in Click Field Service Edge for Fuji MR21
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fse_whats_new_fuji_mr21.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fse_whats_new_fuji_mr21.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98f7731ef98afbce6858a8d108f734d7608b79d922ffc94f80cced7e766457a2
description: Learn about the new features and enhancements that are part of the Service Edge Fuji MR21 release.
products:
  - Field Service
release: "264"
---
# What’s New in Click Field Service Edge for Fuji MR21

Learn about the new features and enhancements that are part of the Service Edge Fuji MR21 release.

## Release Highlights

The Fuji MR21 release focuses on improvements in product trust and providing the highest level of security. As announced recently, Salesforce is retiring Click Field Service Edge. The official end-of-life date is December 31, 2026.

In the spotlight for this release is FSE’s Data Exporter Tool with a few enhancements when loading data objects with multivalue data types, and several cosmetic UI changes to increase clarity and transparency on data export requests. The [Data Exporter Tool](https://help.salesforce.com/s/articleView?id=service.fse_data_exporter.htm&language=en_US) allows customers to accelerate their transition to Salesforce Field Service (SFS) by exporting FSE data objects into a CSV file format.

## Schedule

- Resolved issues.

## Security and Trust

- **Adoption: Decommission of Twilio text messaging services**
    
    Twilio’s text messaging services will be decommissioned from FSE with the deployment of MR21, on Sandbox tenants first and later with the complete rollout to Production. Therefore, to increase service stability and availability, customers should have finished their transition from Twilio’s text messaging services to Google Authenticator by April 26, 2025.
- **Windows 10 end-of-support**
    
    Microsoft has announced that Windows 10 will reach end of support on October 14, 2025. Field Service Edge is already certified with Windows 11 and we recommend starting an internal discussion about this transition.

## Platform

- **Data Exporter Tool: Support for the multivalue data type property**
    
    The Data Exporter tool now supports data objects with the multivalue data type property by creating a new CSV file for each multivalue field occurrence. This new addition of metadata establishes a many-to-many relationship between a source object to a target object, and allows each record to be linked to multiple records of another object (to be exported separately). The user is required to specify the need for such metadata as part of the export preference stage.
- **Deprecation of components: Setup tool**
    
    The Setup tool will be decommissioned from FSE starting with the upcoming release of MR22, planned for September 2025. Customers that use the Data Center as part of the Setup tool to enable the import of calendar data in CSV format will transition to use an alternative interface.

## Mobile

**ClickMobile Touch App**

- Resolved issues.

**Service Edge Mobile App**

- Resolved issues.