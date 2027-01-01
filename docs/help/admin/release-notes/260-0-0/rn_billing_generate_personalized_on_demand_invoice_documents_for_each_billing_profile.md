---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e966e0fefdf87a6de908e4691a083fcccfd87cacdd3babd09ddd4abea0a8b1d
title: Generate Personalized On-Demand Invoice Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_billing_generate_personalized_on_demand_invoice_documents_for_each_billing_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_generate_personalized_on_demand_invoice_documents_for_each_billing_profile.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a15283932fbf004193207ab6cc2543ef8aae3d818d430a82aa12ef136f700fc0
description: Respond to customer needs faster by generating an individual invoice PDF with a single click. Generate urgent invoices without waiting for invoice batch runs. Meet business and compliance requirements by configuring customer-specific invoice templates in billing profiles, which override the Salesforce org default templates.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Generate Personalized On-Demand Invoice Documents

Respond to customer needs faster by generating an individual invoice PDF with a single click. Generate urgent invoices without waiting for invoice batch runs. Meet business and compliance requirements by configuring customer-specific invoice templates in billing profiles, which override the Salesforce org default templates.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Billing license.

**Who:** To customize and manage invoice document templates, you need the DocGen Designer permission set. To generate on-demand invoice documents, you need the Billing Operations User or the Billing Customer Service User permission set, along with the Docgen User permission set.

**How:** To assign a preferred invoice document template for an account, from the App Launcher, find and select **Billing Accounts**. Configure the billing account to include an invoice document template. To generate an invoice document, from the App Launcher, find and select **Invoices**. Open a posted invoice record, and click **Generate Invoice Document**.

#### See Also

- [_Salesforce Help_: Assign Invoice Document Templates to Billing Profiles](https://help.salesforce.com/s/articleView?id=ind.billing_account_document_template.htm&language=en_US)
- [_Salesforce Help_: Generate Invoice PDF Documents for Billing Profiles](https://help.salesforce.com/s/articleView?id=ind.billing_account_specific_invoice_template_configure.htm&language=en_US)