---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73d052a73ef2bdf21e26c731b6ba9a348f61f50138ba0b8acbd47c799662a328
title: guardrails Annotation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-annotation-example-guardrails.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-example-guardrails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1e16c6b67db529b187a00646b69ead95cb446814e63f60ef65fd29a70007b35
products:
  - Revenue Cloud
---

# guardrails Annotation

guardrails is a CML annotation that prevent the constraint engine from changing specified attributes or relations when it resolves the constraint.

|Annotation|`guardrails`|
|----------|------------|
|Applicable to|Constraint|
|Value Type/Values|String. A comma-separated list of the attribute or relation names to protect.|
|Description|Prevents the constraint engine from altering the listed attributes or relations to satisfy the constraint. Defines protections at the constraint level instead of on individual attributes and relations, which avoids conflicts with other constraints that share the same elements. When you guard an attribute, the engine can't change its domain values or When you guard a relation, the engine can't change its cardinality.|

## Example 1: Guard an Attribute

In this generator set model, the UL 2200 compliance constraint requires a secondary voltage of 600V or less. The `Voltage` attribute is guarded, so the engine can't change its domain values to satisfy the constraint.


```nolang
type GeneratorSet : LineItem {
    @(configurable = false)
    int requiredKW = [101..10000];
    string Voltage = ["220/380", "240/416", "277/480", "7976/13800"];
    string standardsAndCompliance = ["Certification-CSA", "Listing-UL 2200"];

    int Voltage3 = strtoint(regexpreplace(Voltage, VOLTAGE_REGEX, "$2"), 0);

    // Guard Voltage so the engine resolves the rule by adjusting the
    // compliance standard, not the domain values of Voltage.
    @(guardrails = "Voltage")
    constraint(standardsAndCompliance == "Listing-UL 2200" -> Voltage3 <= 600,
       "The UL 2200 standard covers stationary engine generator assemblies rated at 600 volts or less.");
}
```

## Example Description and Configurator Result

In example 1, the `guardrails` annotation set to "`Voltage`". As a result, if the user selects the "`Listing-UL 2200`" standard, the engine can't change the domain values of the `Voltage` attribute to resolve the conflict. Instead, the engine either satisfies the constraint by changing an unguarded element, such as `standardsAndCompliance`, or displays a conflict error message. Without the `guardrails` annotation, the engine restricts the domain values of `Voltage` to satisfy the constraint.

