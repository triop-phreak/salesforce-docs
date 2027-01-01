---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc8dba77f591a63575bf1683011a73d5da587452d98ee57119247f65c66b38de
title: What’s New in Click Field Service Edge for Fuji MR22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fse_whats_new_fuji_mr22.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fse_whats_new_fuji_mr22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76c544c1cd5dbd706977690e96ce516d94601588bec0022030f4e277fdae6ffd
description: Learn about the new features and enhancements that are part of the Service Edge Fuji MR22 release.
products:
  - Field Service
release: "264"
---
# What’s New in Click Field Service Edge for Fuji MR22

Learn about the new features and enhancements that are part of the Service Edge Fuji MR22 release.

## Release Highlights

The Fuji MR22 release focuses on improvements in product trust and providing the highest level of security. As announced recently, Salesforce is retiring Click Field Service Edge. The official end-of-life date is December 31, 2026.

In the spotlight for this release is FSE’s [Data Exporter Tool](https://help.salesforce.com/s/articleView?id=service.fse_data_exporter.htm&language=en_US) that allows customers to accelerate their transition to Salesforce Field Service (SFS) by exporting FSE data objects into a CSV file format.

## Schedule

- Resolved issues.

## Security and Trust

- Resolved issues.

## Platform

- **Data Exporter Tool: Support for transformation of boolean field values**
    
    The Data Exporter tool now supports a transformation option that applies to boolean data types. This new capability allows users to follow the SFS data model convention and to transform any FSE boolean field value of an object to Salesforce Field Service (SFS) values. The user is required to select the transformation option during the Export Preference stage.
- **Google Authenticator Reset Option: Self-service for admin**
    
    Google Authenticator, the MFA application that provides an authentication key as part of the log-in process, is now accessible to the admin user from the SOUser view. This new capability enables users to re-register to the service, and for the admin user to reset the registration per each user.

## Mobile

**ClickMobile Touch App**

- New Android app: upgrade Cordova v13.0.0 to v14.0.1 and ensure compatibility with Android 15 (Vanilla Ice Cream).
- Change in the location of the mobile device logs: Old logs won't be accessible after the MR22 deployment (that is, won’t impact the mobile attachments).
- The XML submitted through the application forms must comply with the product security guidelines that require the XML to be structured with a single root node.
- Resolved issues.

**Service Edge Mobile App**

- Resolved issues.