---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95d248918e551ef382d7c4bda4728878d66e8b9d22eedf98338a0f3632f833fb
title: Secure Excel Exports by Disabling Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_rd_disable_formulas_excel_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_rd_disable_formulas_excel_export.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e662343541c2cbdb819fa6328f2ad5b943ed7962ead871e9ce57094884b6aa2
description: Protect your data and reduce security risks when exporting reports as Excel files. Add a straight apostrophe (') before field values that start with characters such as equals (=), plus (+), minus (-), etc., to prevent spreadsheet programs from misinterpreting these cell values as formulas. This protects from potential data manipulation or unintended code execution. Previously, this feature was supported only for CSV exports.
products:
  - Cross Cloud
release: "262"
---
# Secure Excel Exports by Disabling Formulas

Protect your data and reduce security risks when exporting reports as Excel files. Add a straight apostrophe (') before field values that start with characters such as equals (=), plus (+), minus (-), etc., to prevent spreadsheet programs from misinterpreting these cell values as formulas. This protects from potential data manipulation or unintended code execution. Previously, this feature was supported only for CSV exports.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions.

**How:** From Setup, in the Quick Find box, enter Reports and select **Reports and Dashboards Settings**. Select **Disable Formulas in Exported Reports**. In the text box, along with the default characters, you can enter additional characters to detect at the start of field values using commas to separate them.

#### See Also

- [_Salesforce Help_: Disable Formulas in Exported Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_disable_formulas_in_exported_reports.htm&language=en_US)