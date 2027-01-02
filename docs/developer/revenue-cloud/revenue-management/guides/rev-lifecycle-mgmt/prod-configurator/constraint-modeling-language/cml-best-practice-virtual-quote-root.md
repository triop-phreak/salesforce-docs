---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bf2345470594243bbdf05d072a005b1b4bb2cba68d4e1151d84e79b8ba9d4a7
title: "Virtual Quote Root: Model Cross-Bundle Logic Using a Shared Transaction Parent"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-best-practice-virtual-quote-root.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-virtual-quote-root.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a364e6cd9fc3d790d4ee6f9f93a752c06b4220cbfadc5d38ef39e1956bb7a847
products:
  - Revenue Cloud
---

# Virtual Quote Root: Model Cross-Bundle Logic Using a Shared Transaction Parent

For transaction-level rules that span products that have no parent-child relationship, use a virtual quote as a transaction root pattern.

For transaction-level rules that span products that have no parent-child relationship, use a virtual quote as a transaction root pattern. Define a virtual type that exists only to act as the configuration root. Each independent bundle or standalone product hangs off it as a relation. Because the products share the virtual root as a common parent, a rule declared on the virtual root can reach across both subtrees to give cross-bundle interaction logic.

In this example, `GeneratorSet` is a bundle with its own `Accessories` child hierarchy, and `InstallationKit` is an independent standalone product. The `require` rule ties them together at the transaction level, so that any generator that includes accessories must also ship with an installation kit.


```nolang
// Child line inside the GeneratorSet bundle
type Accessory;

// An independent standalone product
type InstallationKit;

// The GeneratorSet bundle owns its own child hierarchy
type GeneratorSet {
    int requiredKW = [101..10000];
    relation Accessories : Accessory[0..99];
}

// Virtual transaction root: never sold on its own. It exists only to
// host cross-bundle rules by giving independent products a shared parent.
type Quote {
    relation generatorSet    : GeneratorSet[0..1];
    relation installationKit : InstallationKit[0..1];

    /**
    * @Title Cross-Bundle Attach Rule
    * When the GeneratorSet includes at least one Accessory, the
    * transaction must also include exactly one Installation Kit.
    */
    require(
        generatorSet.Accessories[Accessory] > 0,
        installationKit[InstallationKit] == 1,
        "An Installation Kit is required when the GeneratorSet includes accessories"
    );
}

```

`generatorSet.Accessories[Accessory] > 0` is the condition, which reaches down into the subtree of `GeneratorSet` to count the `Accessory` lines. `installationKit[InstallationKit] == 1` is the target, which acts on a completely separate branch of the transaction, forcing exactly one installation kit. The rule lives on `Quote`, not on `GeneratorSet` or `InstallationKit`, because only the shared root can see both branches at once. `GeneratorSet` and `InstallationKit` stay independent and sellable on their own, while the transaction-level relationship is layered on top only where they're combined.

