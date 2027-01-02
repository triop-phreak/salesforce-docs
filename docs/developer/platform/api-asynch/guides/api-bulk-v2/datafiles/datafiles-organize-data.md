---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9536a2b9350cc99064a5be22ae7df36d89b48503f44ed368c859ed898e33dde2
title: Organize Data to Minimize Lock Contention
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-bulk-v2/datafiles/datafiles-organize-data.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-organize-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61f203dd39861927d604ea2f6e5343643bae975b1492c39ab3566d7c5a3a03a2
products:
  - Salesforce Platform
---

# Organize Data to Minimize Lock Contention

To minimize the potential for lock contention, consider pre-organizing your data when planning your Bulk API 2.0 data loads.

The Salesforce Platform uses locks to ensure referential integrity of its data — similar to any application built on a relational database. Most transactional database operations only hold these locks for a short time, and the volume isn’t significant enough to cause contention. However, when dealing with large data volume objects or processing large jobs, record locks and contention can become an issue.

Although Bulk API 2.0 conceals the notion of a “batch”, Bulk API 2.0 jobs are still technically composed of batches. Batches are managed tacitly by Bulk API 2.0’s automated batch management functionality.

**tip:** Always test your data loads in a sandbox organization first. Processing times can be different in a production organization.

**Be Aware of Operations that Increase Lock Contention with Bulk API 2.0**

These operations are likely to cause lock contention:

-   Creating users
-   Updating ownership for records with private sharing
-   Updating user roles
-   Updating territory hierarchies

**Organize Bulk API 2.0 Data to Minimize Lock Contention**

For large data loads, sort main records based on their parent record to avoid having different child records (with the same parent) in different jobs.

-   **Example**: When an `AccountTeamMember` record is created or updated, the corresponding Account for this record is locked during the transaction. If you upload different jobs that include `AccountTeamMember` records, and they all contain references to the same account, *they all try to lock the same account*, and it's likely that you experience a lock timeout. When working with `AccountTeamMember` records, organize your CSV data files by `AccountId`.

**note:** Because your data model is unique to your organization, Salesforce can't predict exactly when you experience lock contention problems.

**Bulk API 2.0 Automatic Record Lock Handling (PILOT)**

Based on a popular [suggestion in the Salesforce Idea Exchange](https://ideas.salesforce.com/s/idea/a0B8W00000GdYOBUA3/bulk-api-v2-support-for-serial-concurrencymode), we're now offering a pilot feature that automatically checks for Bulk API 2.0 locking errors and handles them to increase the likelihood of successful job completion.

If you’re interested in a pilot to help you automatically minimize lock contention, *contact your account team and ask to be nominated* for the "Bulk API 2.0 Automatic Record Lock Handling Pilot".

**note:** This feature is not generally available and is being piloted with certain Customers subject to additional terms and conditions. It is not part of your purchased Services. This feature is subject to change, may be discontinued with no notice at any time in SFDC’s sole discretion, and SFDC may never make this feature generally available. Make your purchase decisions only on the basis of generally available products and features. This feature is made available on an AS IS basis and use of this feature is at your sole risk.

