---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc0f3f028d7e076fc858670cb6fb85bea0368d11acafe4b74e89534a831b4117
title: Sequential Numbering in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_sequential_numbering_for_invoices_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_sequential_numbering_for_invoices_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c26d1d114a5660901d5705923b12c4465a0fe260673b1d4d2e36e74479e124e8
description: Use a sequence policy to configure automated sequential numbering for your invoices and credit memos. Generate unique, gapless numbers to create fully traceable records for financial audits.
products:
  - Revenue Cloud
release: "264"
---
# Sequential Numbering in Revenue Cloud

Use a sequence policy to configure automated sequential numbering for your invoices and credit memos. Generate unique, gapless numbers to create fully traceable records for financial audits.

- **[Gapless Sequential Numbering](https://help.salesforce.com/s/articleView?id=ind.billing_gapless_sequential_numbering.htm&release=264.0.0&type=5)**  
    For businesses that handle large volumes of transactions, assigning unique, gapless sequential numbers to invoice and credit memo records is essential for legal compliance, auditing, and reconciliation. Manual numbering introduces operational complexity and increases the risk of errors or fraudulent activity. Billing addresses this challenge by automating the assignment of unique identifiers according to the defined sequence policies.
- **[Turn On Sequential Numbering Features](https://help.salesforce.com/s/articleView?id=ind.billing_setup_sequential_numbering_features.htm&release=264.0.0&type=5)**  
    Apply unique, gapless sequence numbers to transaction records to ensure financial compliance and a clear audit trail. You can also mandate assigning an invoice number to every posted invoice.
- **[Configure Sequence Policies](https://help.salesforce.com/s/articleView?id=ind.billing_sequence_policies_manage.htm&release=264.0.0&type=5)**  
    Define the sequential number structure and the filters for choosing which invoice or credit memo records to number.
- **[Manage Sequential Numbering by Using APIs](https://help.salesforce.com/s/articleView?id=ind.billing_sequential_numbering_apis.htm&release=264.0.0&type=5)**  
    Use APIs to create and update sequence policies, assign sequence pattern values to records, and restore missing sequence values.
- **[Sequential Invoice and Credit Memo Number Assignment](https://help.salesforce.com/s/articleView?id=ind.billing_sequential_number_assignment_and_sequence_gap_reconciliation.htm&release=264.0.0&type=5)**  
    When you post an invoice or a credit memo record, the system evaluates all active sequence policies. If the target object matches the selection conditions of a unique sequence policy, the system assigns the next available sequential number based on that sequence policy to the target object record.