---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9950f8eba181755eb9d1f4c8d47cdf75470a12791a9b3d6220dddfcfe58131f4
title: Customer Data Information Spillage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_customer_spillage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_customer_spillage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 811fcfaf19470b6412d664c2c1fb495304c6d12cddbc9d0c3aa41772185b6671
description: Understand the importance of preventing the unintended exposure of customer data in Salesforce Government Cloud. Learn the compliance requirements for safeguarding customer data, while maintaining security and compliance.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Customer Data Information Spillage

Understand the importance of preventing the unintended exposure of customer data in Salesforce Government Cloud. Learn the compliance requirements for safeguarding customer data, while maintaining security and compliance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Information spillage is the unintended exposure of sensitive data either from: (1) a classified information system to an unclassified information system; or (2) a higher classification or protection level to a lower classification or protection level environment.

To safeguard government data, the Federal Risk and Authorization Management Program (FedRAMP) and the Department of Defense (DoD) enforce security standards for cloud services that US federal agencies use. Immediate response actions include containment, eradication, and notification of authorities, along with efforts to prevent future spillages.

In Salesforce, spillage occurs when a user enters sensitive data into a field or uploads a file to Salesforce that exceeds the current system authorization level. If a spillage occurs, the customer is responsible for the remediation actions. Avoid including, collecting, processing, or storing data that exceeds the current authorization level of the cloud environment where your Salesforce instance is hosted.

Shield Platform Encryption mitigates spillage by ensuring that data associated with potential information spills is unrecoverable from Salesforce-managed backups.

#### See Also

- [Access Government Cloud Compliance Documentation](https://help.salesforce.com/s/articleView?id=ind.government_cloud_access_documentation.htm&release=264.0.0&type=5 "Access documentation to help you protect your data in Salesforce Government Cloud Plus and Government Cloud Plus - Defense.")
- [Delete Unwanted Data in an Organization](https://help.salesforce.com/s/articleView?id=000387294&type=1&mode=1&language=en_US)