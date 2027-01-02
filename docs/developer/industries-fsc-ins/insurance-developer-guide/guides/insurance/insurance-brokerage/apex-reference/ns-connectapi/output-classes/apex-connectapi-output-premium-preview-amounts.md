---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ef25dd7ee85372cc734375bdff159ded26b4a2cea3959667d8dd33e9862e38e
title: ConnectApi.PremiumPreviewAmountsRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-premium-preview-amounts.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-premium-preview-amounts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46bd0b9ea5bec510d061d63f683a096871075db170897f7f45d35f9fc4ac948b
products:
  - Insurance
---

# ConnectApi.PremiumPreviewAmountsRepresentation

Output representation of the rolled-up standard and term premium amounts for a single policy-hierarchy node.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`standardCommission`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|Standard commission amount for the node.|68.0|
|`standardFee`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|Standard fee amount for the node.|68.0|
|`standardPremium`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|Standard premium amount for the node.|68.0|
|`standardTax`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|Standard tax amount for the node.|68.0|
|`termCommission`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|Term commission amount for the node; day-based proration of standard where applicable.|68.0|
|`termFee`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|Term fee amount for the node.|68.0|
|`termPremium`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|Term premium amount for the node.|68.0|
|`termTax`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|Term tax amount for the node.|68.0|
|`totalStandard`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|Total standard amount, including premium, tax, and fee. For surcharge nodes, only this field and `totalTerm` are populated; the component fields are null.|68.0|
|`totalTerm`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|Total term amount, including premium, tax, and fee. For surcharge nodes, only this field and `totalStandard` are populated; the component fields are null.|68.0|

