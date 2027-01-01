---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1319743aa0b207b6a1a1cbe90ac42fd3a8605ae3e27d8200851ded4f89d5b21
title: Bindings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_bindings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_bindings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d1692017c0d12f7d25f7f1af54ca6a444c5fd6379415371fe31803e85049c56
description: Use the Declarations macro path to bind dynamic data. You can use optional attributes in macros to define the typical bindings for the repetitive variables in the each and correlation nodes.
products:
  - Consumer Goods
release: "264"
---
# Bindings

Use the Declarations macro path to bind dynamic data. You can use optional attributes in macros to define the typical bindings for the repetitive variables in the each and correlation nodes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

`Declarations` replaces the macro content with the value in the referenced BusinessObject or ListObject. For example, `{{Declarations::salesOrg.houseNumber}}`. Initially, you are required to declare the BO or the LO in the `DataDeclaration` attribute, later you can use the variables associated with these objects to define the macros path. If the macros path results in null or is unresolved, the macro is shown in the output document for debugging.

In this example, the macros path is defined for extracting the address data. The sales org object is declared with the `LuSalesOrg` type in the DataDeclaration attribute. When the path `{{Declarations::salesOrg.houseNumber}}` is run, the print engine performs the data lookup for the `houseNumber` variable, extracts the associated value, and shows the value in the document.

```
<!-- left out details for brevity -->
<Declarations>
<DataDeclaration name="order" type="BoOrder" />
<DataDeclaration name="salesOrg" type="LuSalesOrg" />
</Declarations>
<ReportLayout pageMargins="[40,40,40,40]">
<table name="ManufacturerTable" dontBreakRows="false" tableLayout="noBorders">
<tbody>
<tr>
<td alignment="right">{{Labels::AddressId; defaultLabel=Address:}}</td>
<td>{{Declarations::salesOrg.houseNumber}} {{Declarations::salesOrg.street}} {{Declarations::salesOrg.zipCode}} {{Declarations::salesOrg.city}}</td>
</tr>
</tbody>
</table>
</ReportLayout>
```