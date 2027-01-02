---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 729b89c9fdc9cb974e9349e8761146afe03bb255be695e5042b23f5e7df5ddc6
title: Salesforce Contracts Additional Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-contracts-additional-info.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-contracts-additional-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed4ae124a42c5b8f89f1896a08267f8f3d965b8b3e5bd066592348f36854d9f4
products:
  - Revenue Cloud
---

# Salesforce Contracts Additional Information

Get to know additional deployment information for Salesforce Contracts in Revenue Cloud, including active or inactive states, and migration considerations.

Document clauses can be in different states, such as Draft, In Approval, Active, and Archived. Keep these considerations in mind regarding the clause statuses.

-   A clause is created in Draft status.
-   During the import process, the clause must be in Draft status. You can update the status after you complete the import process.
-   An archived clause can’t be updated.
-   An active clause can’t be updated, but it can change to Draft status only if it’s not used.
-   An active clause must be moved to Draft status before you update it to Active status.

-   **[Clause Migration Considerations](https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-contracts-clause-migration.md)**  


    Clause migration is a prerequisite for Microsoft 365 template migration. Review these considerations to understand how clause structure, versions, and relationships must exist in the target org before migrating document templates.

-   **[Clause Validations and Migration Constraints](https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-contracts-clause-validation-migration-constraints.md)**  


    Validation rules, data model constraints, and known migration behaviors that affect clause records during migration. Review this reference to understand sequencing, status handling, and dependency requirements that can impact migration success.


