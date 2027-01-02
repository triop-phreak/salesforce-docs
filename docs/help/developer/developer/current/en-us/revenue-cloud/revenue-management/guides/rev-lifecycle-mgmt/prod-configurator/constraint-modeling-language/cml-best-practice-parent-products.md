---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adea03f4bbc84423b20e5bb43c7e5f5e3777a3e0638ec4775f81a514a72ae2c6
title: "Parent Products: Configure Child or Grandchild Products Based on the Parent Product"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-best-practice-parent-products.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-parent-products.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d7dc4225f74131eac82082367f6d3d9e480542ca60b70863b597a97d4ff6693
products:
  - Revenue Cloud
---

# Parent Products: Configure Child or Grandchild Products Based on the Parent Product

Use the parent keyword to configure child and grandchild products dynamically based on the parent product.

Use the `parent` keyword to configure child and grandchild products dynamically based on the parent product. Control visibility or availability for the child or grandchild using the keyword.

**note:** The `parent` keyword isn't supported with Group Type. When you organize components in Product Component Groups, the Group Type becomes an intermediate parent in the hierarchy. To reach the bundle root, use parent(attribute, 1) to skip the group, or use the dot-notation pattern from the bundle level, groupVariable.childRelation.attribute, instead of parent(). See [Group Type](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/cml_group_type.htm).

In this example, grandchild products are excluded based on which parent product they belong to.



```nolang
type LineItem;

/*
 * Parent 1: Industrial Bundle
 * Sets the context 'ApplicationType' to "Industrial"
 */
type IndustrialGeneratorBundle : LineItem {
    relation enclosurePackage : EnclosurePackage[1..999];

    relation enclosurePackage1 : EnclosurePackage[1..999];

    relation enclosurePackage2 : EnclosurePackage;

    string ApplicationType = "Industrial";
}

/*
 * Parent 2: Residential Bundle
 * Sets the context 'ApplicationType' to "Residential"
 */
type ResidentialGeneratorBundle : LineItem {
    relation enclosurePackage3 : EnclosurePackage[1..999];

    relation enclosurePackage4 : EnclosurePackage;

    string ApplicationType = "Residential";
}

/*
 * Shared Component: Enclosure Package
 * Uses parent() to read the ApplicationType and excludes items accordingly.
 */
type EnclosurePackage : LineItem {
    relation soundInsulation : SoundInsulation[0..999];
    relation weatherProofing : WeatherProofing[0..999];
    relation heater : Heater[0..999];
    relation lighting : InternalLighting[0..999];

// Retrieve the context tag from the parent bundle
    string parentApp = parent(ApplicationType);

    message(true, parentApp);

    // Logic 1: Exclude Lighting and Heater for BOTH bundles
    exclude(parentApp == "Industrial" || parentApp == "Residential", lighting[InternalLighting]);
    exclude(parentApp == "Industrial" || parentApp == "Residential", heater[Heater]);

    // Logic 2: Residential (Basic) excludes Sound Insulation
    exclude(parentApp == "Residential", soundInsulation[SoundInsulation]);

    // Logic 3: Industrial (Pro) excludes Weather Proofing
    exclude(parentApp == "Industrial", weatherProofing[WeatherProofing]);
}

// --- Sub-components ---

type SoundInsulation : LineItem {
    @(defaultValue = "Foam")
    string Material = ["Foam", "Fiberglass"];
}

type WeatherProofing : LineItem {
    @(defaultValue = "Standard")
    string Grade = ["Standard", "Marine"];
}

type Heater : LineItem;

type InternalLighting : LineItem;
```
