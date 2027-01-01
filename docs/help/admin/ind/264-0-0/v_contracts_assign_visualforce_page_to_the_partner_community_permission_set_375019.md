---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 099dc9d04ae5708e875ce0d06ba46a733ab29cd487d1921558d225807f72dd8a
title: Assign Visualforce Page to the Partner Community Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_assign_visualforce_page_to_the_partner_community_permission_set_375019.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_assign_visualforce_page_to_the_partner_community_permission_set_375019.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb78c41b0f8b7596e7a7060015bda2008293913edc1d1e4fd631e05f3f3cb03c
description: To download PDF versions of documents for Web-based templates in Spring '20 Minor Release, complete the following procedure.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Assign Visualforce Page to the Partner Community Permission Set

To download PDF versions of documents for Web-based templates in Spring '20 Minor Release, complete the following procedure.

1. In Setup, in the Quick Find box, enter **Permissions**.
2. Click **Permission Sets**.
3. Click the name of the Permission Set of your Partner Community (Example: Vlocity\_CLM\_Classic\_Partner\_Community).
4. Click **Visualforce Page Access**.
5. Click **Edit**.
6. From the **Available Visualforce Pages** column, select **namespace.ContractVersionDocumentPdf** (Example: vlocity\_cmt.ContractVersionDocumentPdf).
7. Add this page to the **Enabled Visualforce Pages** column.
8. From the **Available Visualforce Pages** column, select **namespace.DocGenFileUtil** (Example: vlocity\_cmt.DocGenFileUtil).
9. Add this page to the **Enabled Visualforce Pages** column.
10. Click **Save**.