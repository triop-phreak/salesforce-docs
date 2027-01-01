---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3aa00ef68c546a8202295008cd1b4e18185b7f1cefc23a9542240d575d03bbee
title: Data Classification and Protection in Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_data_classification_and_protection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_data_classification_and_protection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: beb562fb9374e8ee8026279f5c1504ffdcce20ecfa12baac78874a16be14469e
description: Salesforce Government Cloud Plus provides a layered approach to data governance—from classifying fields by sensitivity level to encrypting data at rest, tracking change history for forensic audits, and masking sensitive information before it reaches AI models or sandbox environments. Understanding these capabilities helps your agency select and implement the right protections for your compliance posture and data handling requirements.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Data Classification and Protection in Government Cloud

Salesforce Government Cloud Plus provides a layered approach to data governance—from classifying fields by sensitivity level to encrypting data at rest, tracking change history for forensic audits, and masking sensitive information before it reaches AI models or sandbox environments. Understanding these capabilities helps your agency select and implement the right protections for your compliance posture and data handling requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small version"><colgroup><col style="width:25%"> <col style="width:75%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Version</td><td class="slds-cell-wrap" style="vertical-align:top;">1.0</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Last Updated</td><td class="slds-cell-wrap" style="vertical-align:top;">May 2026</td></tr></tbody></table>

Data Classification metadata in Salesforce allows customers to tag and categorize the data they store based on its sensitivity and the compliance regulations that govern it. By classifying data, Salesforce administrators define the intent of their data which allows this metadata to act as an "instruction manual" for advanced security tools such as Salesforce Shield and the Einstein Trust Layer. Data Classification enables customers to categorize data based on the following metadata fields:

- **Data Sensitivity Level:** Categorizes the risk associated with a field, such as Public, Internal, Confidential, or Restricted.
- **Compliance Categorization:** Tags fields that fall under specific regulatory frameworks like HIPPA, GDPR, PII, PHI, or PCI.
- **Data Owner:** Identifies the user or group responsible for the governance of that data set.
- **Implementation:** These values are assigned at the field level via Setup or programmatically using the Metadata API.

## Advanced Data Protection and Governance

Once data is classified, customers can implement tiered governance to expand the protection of their data. This can be divided between standard platform tracking and advanced enforcement through Salesforce Shield.

## Salesforce Shield

Salesforce Shield is a suite of security products that builds extra levels of security, compliance, and governance into your business-critical apps.

- **Shield Platform Encryption:** Allows customers to natively encrypt data within Salesforce at varying levels of granularity while managing encryption key material. Customers can utilize Platform Encryption to encrypt data at rest, such as fields, files, using AES 256-bit encryption, while maintaining critical business functionality like search and validation.
- **Field Audit Trail:** An enhancement to standard tracking that allows customers to know the state and value of their data for any date at any time. Field Audit Trail allows for the monitoring of up to 60 fields per object and allows data to be retained until the customer manually deletes it, ensuring long-term forensic auditability.
- **Event Monitoring:** Provides customers valuable insight into who's accessing data and how, where data is being accessed from, and the ability to build policies that proactively keep data secure.

## Data Masking (AI & Sandboxes)

To help protect data when it is processed by Generative AI (Prompt Builder) or moved to non-production environments, customers that are administrators in their Salesforce Org can utilize Data and Field Masking provided through the Einstein Trust Layer and Salesforce Data Mask.

The Einstein Trust Layer is a secure AI architecture, built into the Salesforce platform. It's a set of agreements, security technology, and data and privacy controls used to keep your company safe while you explore generative AI solutions.

- **Field Based Masking:** Uses Data Classification metadata to identify and mask specific fields before a prompt is sent to a Large Language Model (LLM). This ensures sensitive data is kept sensitive.
- **Pattern-Based Masking:** Employs machine learning to detect and mask data following specific formats, such as Social Security Numbers, even if they aren't explicitly tagged.

## Salesforce Data Mask

Data Mask is a platform-native obfuscation technology that is used to mask sensitive customer data in any full or partial sandbox. When sandbox data is masked, customers can't unmask it. This irreversible process ensures that the data isn't replicated in a readable or recognizable way into another environment. Production data remains unaffected, however customers can always refresh the data from production and create a sandbox org.

- **[Classify and Protect Data in Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_classify_and_protect_data.htm&release=264.0.0&type=5)**  
    Configure data classification settings, enable field change tracking, and implement advanced data protections in your Salesforce Government Cloud Plus org. These procedures walk you through tagging fields by sensitivity and compliance category, enabling Field History Tracking, and reviewing Salesforce Shield.