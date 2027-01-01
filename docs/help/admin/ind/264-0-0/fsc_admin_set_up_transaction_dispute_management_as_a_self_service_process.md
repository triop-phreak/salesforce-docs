---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12b6d00a9c0c15f48b2230afdae4ff449247f2ea021d7688e5d2f4f01648ef89
title: Set Up Transaction Dispute Management as a Self-Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_set_up_transaction_dispute_management_as_a_self_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_transaction_dispute_management_as_a_self_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f33f6b0122eebd41b35af68e9efeda4cf595a2419e4c4aa15261a519ea41cd4b
description: Configure a self-service portal using the Financial Services Client Portal template to give your customers a self-guided process to raise disputes related to their financial transactions.
products:
  - Financial Services
release: "264"
---
# Set Up Transaction Dispute Management as a Self-Service Process

Configure a self-service portal using the Financial Services Client Portal template to give your customers a self-guided process to raise disputes related to their financial transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Before you begin, ensure you’ve set up the Transaction Dispute Management service process. See [Transaction Dispute Management Setup and Configuration](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_transaction_dispute_management.htm&release=264.0.0&type=5 "Setting up Transaction Dispute Management transforms your Salesforce instance into a unified workspace for resolving financial disputes. To configure Transaction Dispute Management, enable permissions, define the data model, and establish connections with external systems.").

1. Configure the Transaction Dispute Management service process for self-service on the Financial Services Client Portal. Complete all the steps in [Configure Self-Service for Retail Banking Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_self_service_for_retail_banking_service_processes.htm&type=5&language=en_US).
2. Assign user permissions to access Named Credentials and External Credentials needed for secured access to transaction enrichment providers.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. Scroll down to locate the **Administrative Permissions** section and then select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.