---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a5d221ec51784c90b60be93d6c8ea80d9647d3ed2b7fedae6ca9ab2e0b3894a
title: History Tracking Enhancements in the Shield Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shield_extension_history_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shield_extension_history_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d065e11d784990b0b9ac5a2cc2c82950ec9839167ea00c499cf062ed49b2cc1a
description: The Shield Extension managed package includes Field History Explorer and History Retention Policy Manager features. Each provides detailed insights into data changes. Use these features to conduct thorough audits and quickly take action to resolve any unauthorized activities.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# History Tracking Enhancements in the Shield Extension

The Shield Extension managed package includes Field History Explorer and History Retention Policy Manager features. Each provides detailed insights into data changes. Use these features to conduct thorough audits and quickly take action to resolve any unauthorized activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Shield or Salesforce Shield Platform Encryption add-on subscription.</td></tr></tbody></table>

Each Salesforce org comes with the default capability of tracking up to 20 fields per object. When you turn on Field Audit Trail, you can configure up to 200 fields per object for tracking.

## History Retention Policy Manager

In the History Retention Policy Manager, you can manage the tracking and retention of field history across supported objects.

With this tool, you can identify and track sensitive fields using automated visual indicators and filtering. This helps pinpoint high-risk fields to ensure they are properly tracked.

Additionally, you can control data retention by setting archive and retention periods. This aids in complying with audit and compliance requests and reduces the risk of long-term exposure of sensitive data. The centralized location of the History Retention Policy Manager also helps you comply with changes in regulatory requirements.

Furthermore, you can monitor changes by viewing previous snapshots of history retention policies. This enables audit trails and demonstrates compliance efforts.

## Field History Explorer

The Field History Explorer feature complements Field Audit Trail. Using this feature, you can search for a specific record to view history changes for all tracked fields on that record. The information provides a detailed audit trail, showing who changed what and when. This can be important for looking into suspicious activities related to data changes.

Using the Over Time, By Field, and By Use views, you can find and understand change patterns. These views help you identify possible security breaches or unauthorized access.

You can also revert changes directly within the Field History Explorer, quickly correcting errors or undoing unauthorized modifications, thus minimizing potential damage or data loss.

Read more about Field History Explorer and History Retention Policy Manager, in the [Own from Salesforce Knowledge Base](https://support.owndata.com/s/salesforce-subtopics).