---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90d81050800c3d2eff77c36999b8d8ef1b17fc87b0e142e6f968f607cee6ab9e
title: Assign Visualforce Page to the Partner Community Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_assign_visualforce_page_to_the_partner_community_set_374640.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_assign_visualforce_page_to_the_partner_community_set_374640.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d8b3fa2e86321a8417456ea7acf27dad98995c14a90fa98f61bf9f45ec6ec8f
description: To download PDF versions of documents for Web-based templates in Spring '20 Minor Release, complete the following procedure.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Assign Visualforce Page to the Partner Community Set

To download PDF versions of documents for Web-based templates in Spring '20 Minor Release, complete the following procedure.

1. In Setup, in the Quick Find box, enter **Permissions**.
2. Click **Permission Sets**.
3. Click the name of the Permission Set for your Partner Community (Example: Vlocity\_CLM\_Classic\_Partner\_Community).
4. Click **Visualforce Page Access**.
5. Click **Edit**.
6. From the **Available Visualforce Pages** column, select **namespace.ContractVersionDocumentPdf** (Example: vlocity\_cmt.ContractVersionDocumentPdf).
7. Add this page to the **Enabled Visualforce Pages** column.
8. From the **Available Visualforce Pages** column, select **namespace.DocGenFileUtil** (Example: vlocity\_cmt.DocGenFileUtil).
9. Add this page to the **Enabled Visualforce Pages** column.
10. Click **Save**.