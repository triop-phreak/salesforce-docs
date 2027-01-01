---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3940dfb3fa72785846ee30520ca3d2d740b38a5a8060ff1523a09cf6bde5c383
title: Salesforce Integration User License (API Only)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_integration_user_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_integration_user_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fe4c99420bca573aa22e6e6d2dd2d1c13dde3c0348fda87272f6fa3ec3483fa
description: "The Authenticated User connects the application to the client's Salesforce org. Own doesn't currently support this type of license because the standard API configurations for the Salesforce API Integration User license have insufficient privileges to support usage as the Authenticated User for Own applications: Backup & Recover, Archive, and Seeding."
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Salesforce Integration User License (API Only)

The Authenticated User connects the application to the client's Salesforce org. Own doesn't currently support this type of license because the standard API configurations for the Salesforce API Integration User license have insufficient privileges to support usage as the Authenticated User for Own applications: Backup & Recover, Archive, and Seeding.

## Missing or Unsupported Objects

As of February 5, 2024, the Salesforce Integration User license, when used as the Authenticated User for Backup & Recover, Archive, and Seeding, has objects that are missing or unsupported. These objects include, but aren't limited to:

- BrandTemplate
- CollabDocumentMetric
- CollabDocumentMetricRecord
- CollabTemplateMetric
- CollabTemplateMetricRecord
- CollabUserEngagementMetric
- CollabUserEngmtRecordLink
- EmailDomainFilter
- EmailDomainKey
- EmailRelay
- EmailServicesAddress
- EmailServicesFunction
- EmailTemplate
- EnhancedLetterhead
- EnhancedLetterheadFeed
- LocationTrustMeasure
- LocationTrustMeasureShare
- OrgEmailAddressSecurity
- OrgWideEmailAddress
- TwoFactorInfo
- TwoFactorMethodsInfo
- TwoFactorTempCode

## Responsibility for Updating Permission Changes

After changes to users, profiles, or any type of permission changes, you are responsible to check that everything you need in a backup is as expected.