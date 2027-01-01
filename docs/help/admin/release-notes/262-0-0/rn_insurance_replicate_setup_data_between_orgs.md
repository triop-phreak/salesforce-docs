---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01f694ff7ef7e911710ae91944cdfefa1d773566766f99241b29edc779901554
title: Replicate Insurance Setup Data Between Orgs with Ease
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_insurance_replicate_setup_data_between_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_replicate_setup_data_between_orgs.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37a03db44e4ac0804f09b970b4d8b247dfdf5e22060ff3cba98d2ddc1a3ffe6f
description: Copy an insurance product model from your sandbox org to your production org with a single Salesforce CLI command and the standard dataset definition. Get the products, attributes, and other related records that make up the product hierarchy without manually recreating or linking records. Create your own dataset definitions to copy setup data in other standard or custom objects from one org to another.
products:
  - Cross Cloud
release: "262"
---
# Replicate Insurance Setup Data Between Orgs with Ease

Copy an insurance product model from your sandbox org to your production org with a single Salesforce CLI command and the standard dataset definition. Get the products, attributes, and other related records that make up the product hierarchy without manually recreating or linking records. Create your own dataset definitions to copy setup data in other standard or custom objects from one org to another.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Digital Insurance.

**When:** This feature is available starting June 10, 2026.

**How:** Install the [plugin-data-setup-transfer](https://github.com/salesforcecli/plugin-data-setup-transfer) Salesforce CLI plugin, authenticate to your source and target orgs, and run the `sf data setup transfer` command with the built-in dataset definition or your own dataset definition file.

#### See Also

- [_GitHub_: plugin-data-setup-transfer README](https://github.com/salesforcecli/plugin-data-setup-transfer/blob/main/README.md)
- [_GitHub_: Data Transfer User Guide](https://github.com/salesforcecli/plugin-data-setup-transfer/blob/main/doc/data-transfer-user-guide.md)