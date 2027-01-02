---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccb26a00a998275a7358bb46ddd032f1ea0828a2a1776fd34dc14d8edb31ba3f
title: FlowCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-flowcategory.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-flowcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bc8ff0b6de7a7036530ce2b6d65bc8556988eadebf2b9f6ac440e7918a07545
products:
  - Salesforce Platform
---
# FlowCategory

Represents a list of flows that are grouped by category. Flows aren’t added directly to a Lightning Bolt Solution. Instead, add the category the flows are in to the Lightning Bolt Solution.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

FlowCategory components have the suffix `.flowCategory` and are stored in the `flowCategories` folder.

## Version

Introduced in API version 43.0.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** The description of this flow category.

### flowCategoryItems

- **Type:** [FlowCategoryItems[]](#flowcategoryitems-type)
- **Required:** No
- **Description:** The list of flows in this flow category.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for this flow category, which appears in Setup.

## FlowCategoryItems Type

Represents the list of flows in a flow category.

### Fields

#### flow

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the flow.

## Declarative Metadata Sample Definition

The following is an example of a FlowCategory component.

```
<?xml version="1.0" encoding="UTF-8"?>
<FlowCategory xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <flowCategoryItems>
        <flow>PausableFlow</flow>
    </flowCategoryItems>
    <flowCategoryItems>
        <flow>BankingFlow</flow>
    </flowCategoryItems>
    <masterLabel>updateBenefits</masterLabel>
        <description>All the update benefits.</description>
</FlowCategory>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>updateBenefits</members>
        <name>FlowCategory</name>
    </types>
    <version>43.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

