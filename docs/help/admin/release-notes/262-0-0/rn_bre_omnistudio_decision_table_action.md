---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee5b524a0502d1345c1507c36cd17b8e922008968d7a3aa2c96bc37f90d71df7
title: Call Decision Tables from Omnistudio Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_bre_omnistudio_decision_table_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bre_omnistudio_decision_table_action.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65a1ca63467da3e172ff2c0ee134729bfc615786f03d41df385d9b3195c6d32a
description: Connect decision tables to Omnistudio without custom code or manual workarounds. With a new enhanced action, rule designers can run decision tables directly from Integration Procedures, map transaction data to the inputs, and merge the results into the data flow. Decision tables join decision matrices as supported Business Rules Engine lookup tables in Omnistudio, giving you no-code integration for both.
products:
  - Cross Cloud
release: "262"
---
# Call Decision Tables from Omnistudio Integration Procedures

Connect decision tables to Omnistudio without custom code or manual workarounds. With a new enhanced action, rule designers can run decision tables directly from Integration Procedures, map transaction data to the inputs, and merge the results into the data flow. Decision tables join decision matrices as supported Business Rules Engine lookup tables in Omnistudio, giving you no-code integration for both.

**Where:** This change applies to Lightning Experience in Enterprise, Professional, Unlimited, and Developer editions where Business Rules Engine is enabled.

**How:** In the Integration Procedure designer, add the **Decision Table** action. Then, select an active decision table, and map your input data to the table inputs with Omnistudio merge fields. When the Integration Procedure runs, the action runs the table and merges the results into the data JSON.

#### See Also

- [_Salesforce Help_: Call a Lookup Table from an Integration Procedure](https://help.salesforce.com/s/articleView?id=ind.invoke_decision_matrix_integration_procedure.htm&language=en_US)