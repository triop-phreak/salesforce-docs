---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ab3ff6a4e8cbca181d4ba2c59edb1c3c71725e31c37073a22a9cc008fe1540a
title: Scratch Org Allocations for Salesforce Partners
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/isv-partner-scratch-org-allocations.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/isv-partner-scratch-org-allocations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 806ac9a3e0be37ad014aece406b85b12e4d1c701e0853904dac3f13fcfb1a234
products:
  - AppExchange
---

# Scratch Org Allocations for Salesforce Partners

To ensure optimal performance, Salesforce partners are allocated a set number of scratch orgs in their Partner Business Org (PBO). These allocations determine how many scratch orgs you can create daily, and how many can be active at a given point.

By default, Salesforce deletes scratch orgs and their associated ActiveScratchOrg records from your Dev Hub when a scratch org expires. All partners get 100 Salesforce Limited Access - Free user licenses.

## Active PBOs

- 150 active
- 300 daily

## Trial PBOs

- 20 active
- 40 daily

## Scratch Org Snapshot Allocations

The number of snapshots you can create (active and daily) is the same as the active scratch org allocation.

## Package Version Creation Limits

The maximum number of package versions you can create per day is equal to the daily allocated scratch orgs. For example, if you’re allocated 300 daily scratch orgs, you’re also allowed to create 300 package versions per day.

If you specify `--skipvalidation` when creating a package version, the maximum number of package versions you can create using [skip validation](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_skip_validation.htm) is 500 per day.
