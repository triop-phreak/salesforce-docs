---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af73027442796089c667515aeee63f0695434b5671c3da3bd85e976ed45d211f
title: Considerations for Privacy Center Data Retention
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/privacy_center_retention_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.privacy_center_retention_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdee02713cedac8499ac5d0c356f7cb0464c57daddaac1c1e2dcfc7edf96f716
description: When you process Salesforce records with Data Management or Right to Be Forgotten policies, you can copy the records to an external data store for retention. Review these guidelines and limitations when implementing data retention with Privacy Center.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Considerations for Privacy Center Data Retention

When you process Salesforce records with Data Management or Right to Be Forgotten policies, you can copy the records to an external data store for retention. Review these guidelines and limitations when implementing data retention with Privacy Center.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

This topic applies to Privacy Center on the Salesforce platform, released in Winter ’24. For the managed-package version of Privacy Center that uses Heroku for retention, see [Legacy Privacy Center: Satisfy Customer Requests and Data Privacy Laws](https://help.salesforce.com/s/articleView?id=xcloud.privacy_center.htm&type=5&language=en_US).

## How to Configure Data Retention

The data retention setup is available when you add an object to a Data Management or Right to Be Forgotten policy. You can select retention options after applying mask or deletion rules to the object’s records. For detailed instructions, see [Retain Records on an Object](https://help.salesforce.com/s/articleView?id=xcloud.retention_data_management_policies.htm&release=264.0.0&type=5 "Choose whether you want to copy records to an external data store for retention.").

## Data Retention Availability

Data retention isn’t available in Government Cloud.

## Limitations

The record retention process converts newline and tab characters in long or rich text fields. Newline characters become `\n` or `\r`, and tab characters become \\t. As a result, retained copies don't include the original line breaks or tab spaces.

If your policy includes a [formula field](https://help.salesforce.com/s/articleView?id=platform.customize_formuladef.htm&language=en_US) with an invalid formula, data retention fails, and the job session can't complete. Either correct the formula field or remove it from your policy, and then rerun the policy.

## Retention Stores

Your Salesforce org creates a data retention store automatically when executing a data retention job for the first time. Alternatively, you can create a production org data retention store manually from the Privacy Center app Data Stores tab. Retention stores are built on Hyperforce infrastructure and are maintained in the same region as your Salesforce org.

While you can create only one data retention store for each production org, you can create multiple sandbox data stores for development and testing. Production data stores have storage volume limits, while sandbox data stores have no storage limit. If you have a data retention store associated with your production org, you can create a sandbox store directly from your production org's UI. From the Data Stores tab, click **Create Sandbox Store**. Your sandbox store appears as a new row in the list view.

To delete the data retention store that’s associated with your production org, contact Salesforce Customer Support. To view records in your retention store, use the [Salesforce Connect adaptor for Privacy Center](https://help.salesforce.com/s/articleView?id=platform.salesforce_connect_privacy_center.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)

Note Retention store usage includes stored records, files, and their associated metadata. Because metadata snapshots contribute to the total usage, the metadata table size can appear disproportionately larger than the actual record data, particularly when storing a small amount of data.

## Data Encryption

Privacy Center retention data is stored in the nearest Hyperforce region to your org instance and is fully integrated and compliant with Salesforce’s security and data classification policies. All data transfers use the TLS 1.3 security protocol, and data is encrypted at rest using the AES-256 algorithm. Your retained data never leaves the Salesforce trust boundary.