---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45368bb166d3b9f2e36802a525a4b56b0948ee7d8b50a30724fc0af9de78e4e0
title: Global Consent Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_consent_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_consent_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 177ec6177fdf810aba5ae465623cf0d190404eff9ef62e1168489a5a4cefccca
description: Manage and track customer consent from a single system of record across your marketing and data processing activities.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Global Consent Manager

Manage and track customer consent from a single system of record across your marketing and data processing activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

Traditionally, Salesforce stores consent across several [related objects](https://developer.salesforce.com/docs/platform/data-models/guide/privacy-consent.html), so understanding a single customer's preferences can mean checking multiple places. Global Consent Manager replaces that with a flattened, attribute-based model that brings consent details together in one place. Global Consent Manager creates a single consent record that you can query and manage at scale.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)

Note The Global Consent Manager setup assistant walks you through initial configuration. Consent settings are also available directly from the **Global Consent** tab.

## How Global Consent Manager Works

Global Consent Manager stores and manages consent in these ways.

- Global Consent Manager stores consent details as attributes on a single record rather than separate objects. This attribute-based model supports high performance at scale.
- Every change becomes a permanent entry, so you have an auditable history of when and how people granted or withdrew consent.
- A single Global Consent Definition can serve multiple use cases. Reuse it across campaigns instead of building a new consent structure for each one.
- Global Consent Manager's flattened model brings in consent data no matter how you structured it, so it adapts to many use cases and implementation patterns.

## Key Concepts

Here are some terms that apply to Global Consent Manager.

Global Consent Definition

A reusable template that groups the set of attributes needed for a consent use case. For example, a single Newsletter Subscription definition can cover every newsletter that shares core attributes.

Attributes

The fields that make up a consent record. Some fields are required, such as Consent Status and Consent Purpose. You can also add custom Additional Attributes for business-specific data, such as product lines or delivery frequencies.

Guided Consent Management Layouts

Customizable components that control how consent appears on data subject records, including contacts, leads, person accounts, individuals, and users. The Communication Consent layout handles messaging, such as newsletters. The Action Consent layout handles data processing activities, such as third-party data sharing or AI model training. Admins configure each layout to determine the visible consent definitions and attributes.

- **[Consent Attributes and Legacy Object Mapping](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_attribute_reference.htm&release=264.0.0&type=5)**  
    Review the attributes that make up a consent record and see how they map to the standard Salesforce consent objects.
- **[Attribute Management](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_attribute_management.htm&release=264.0.0&type=5)**  
    Attribute Management controls the picklist values and custom attributes that consent records capture.
- **[Global Consent Definitions](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_definitions_about.htm&release=264.0.0&type=5)**  
    Global Consent Definitions are reusable templates that group consent attributes for each compliance use case.
- **[Guided Consent Management Layouts](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_layouts.htm&release=264.0.0&type=5)**  
    Guided Consent Management Layouts control how consent records appear when you view and manage a data subject's consent.
- **[Configure Consent Export Settings](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_export.htm&release=264.0.0&type=5)**  
    Configure where Global Consent Manager exports consent records, and enable export to your Amazon S3 bucket.
- **[Stream Consent Data to Data 360](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_stream.htm&release=264.0.0&type=5)**  
    Stream consent records from Global Consent Manager to Data 360 to sync customer preferences.
- **[Enable Consent Event Publishing](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_event_publishing.htm&release=264.0.0&type=5)**  
    Publish a Global Consent platform event each time a consent record changes so your automations and integrations receive updates in real time.
- **[Review the Consent Audit Log](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_audit.htm&release=264.0.0&type=5)**  
    Look up a consent record and review the full history of how its consent status has changed.

#### See Also

- [Connect REST API Developer Guide: Global Consent Manager Resources](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core)