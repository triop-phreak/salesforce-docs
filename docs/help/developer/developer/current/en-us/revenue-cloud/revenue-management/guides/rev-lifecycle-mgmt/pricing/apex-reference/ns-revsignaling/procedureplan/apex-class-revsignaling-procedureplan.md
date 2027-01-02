---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aebc9902f2f686393c968c916e1d59c30c4ecd50524033a53d7bd2a410767b34
title: ProcedurePlan Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/apex-reference/ns-revsignaling/procedureplan/apex-class-revsignaling-procedureplan.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-revsignaling-procedureplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 766699cb206bb3933f57e54c6c310b561d2f05e166590da175040ac29bfb6b43
products:
  - Revenue Cloud
---

# ProcedurePlan Class

Represents the instance of the current pricing procedure plan that you're working on.

## Namespace

[RevSignaling](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-revsignaling.md)

-   **[ProcedurePlan Properties](#procedureplan-properties)**  

    Learn more about the properties that are available with the ProcedurePlan class.

## ProcedurePlan Properties

Learn more about the properties that are available with the ProcedurePlan class.

The `ProcedurePlan` class includes these properties.

-   **[prevStepOutput](#prevstepoutput)**  

    Output of the previous step that's executed and passed to the next step.

### `prevStepOutput`

Output of the previous step that's executed and passed to the next step.

#### Signature

`public Map<String,ANY> prevStepOutput {get; set;}`


#### Property Value

Type: Map\<String,Object>
