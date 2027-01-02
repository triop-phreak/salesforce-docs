---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44e55e82c15e6463162d1008712a39d127688d4e0e6d715072958e929edc7ea3
title: Custom Access Control Model Examples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-security-guest-user-custom-access-examples.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-security-guest-user-custom-access-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0f3ff0eb40c13ce912c9de83128a81c94d13ffd1eb4da05f1fb8ddc55fe95c5
products:
  - Experiences
---

# Custom Access Control Model Examples

These code and flow examples use a custom access control model to provide unauthenticated guest users access to create records.

-   **[Sample Code Without Sharing: Give Guest Users Access to Create Records and Read Them Later](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-sample-code-guest-users-create-read-later.md)**  


    These code samples support two separate interactions. In the first interaction, the guest user creates a case. To allow for future access, an Apex method replaces the record ID with an encrypted string. When the guest user wants to read the case later, they enter the encrypted string. An Apex method decrypts the string and uses it to retrieve the case.

-   **[Sample Flow: Give Guest Users Access to Create Records](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-sample-flow__let-guest-users-create-records.md)**  


    In this sample flow, the guest user enters feedback and the flow stores it in a custom object record. The guest user doesn’t have access to read the record after creation.

-   **[Sample Code Without Sharing: Give Guest Users Access to Create and Read Records in the Same Transaction](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-sample-code-guest-users-create-read-same-transaction.md)**  


    In this collection of code samples, the guest user enters details to report a support issue and Apex code creates a case. An Apex method retrieves the new record and Aura components display parts of the record to the guest user after creation. The Apex code runs without sharing because we aren’t relying on object permissions and platform sharing to allow the guest user to access the record.

-   **[Sample Flow Without Sharing: Give Guest Users Access to Create and Read Records in One Flow](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-sample-flow-guest-users-create-read-one-flow.md)**  


    In this sample flow, the guest user enters details to report a support issue and the flow creates a case. After the guest user creates the record, a default active user becomes the owner of the record and the guest user doesn’t have direct access to it. The flow then retrieves the new case to get the case’s `CaseNumber` and `Status` fields and displays those fields to the guest user. Because the guest user doesn’t own the record after creation and the flow must retrieve the record, the flow runs without sharing.

-   **[Sample Code Without Sharing: Give Guest Users Access to Create Records and Update Them Later](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-sample-code-guest-users-create-update-later.md)**  


    These code samples support two separate interactions. In the first interaction, the guest user creates a case. For security reasons, an Apex method replaces the record ID with an encrypted string. When the guest user wants to close the case later, they enter that encrypted string. An Apex method decrypts the string to get the record ID, uses the record ID to select the case, and updates the case’s status.


