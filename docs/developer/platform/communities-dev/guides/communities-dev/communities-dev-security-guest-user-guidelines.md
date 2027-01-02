---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46e2f6cbe10dc86bf57fd860a874782222c1a31f12fa24f08f3d92815fa1c4e7
title: Unauthenticated Guest User Guidelines
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-security-guest-user-guidelines.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-security-guest-user-guidelines.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9bed912cd66a4f58ad63070a9e41fcb52a31ed62b5ef98e9d0f1fb3426ffc5d
products:
  - Experiences
---

# Unauthenticated Guest User Guidelines

Consider these guidelines about record ID encryption and providing different levels of access to unauthenticated guest users before you choose a declarative or custom access control model.

-   **[Encrypt Record IDs for Guest Users](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-record-id-encryption-for-guest-users.md)**  


    For security reasons, don’t allow guest users to look up records by record ID unless you want the record to be public. When a guest user creates a record and wants to access it later, create an encrypted string that uses a combination of the record ID, record creation timestamp, and a current timestamp. The encrypted string acts as a unique identifier for the record that only the record creator has. At a later date, the Apex code that handles the request requires the guest user to submit the encrypted string. That Apex code decrypts the string to get the record ID and other record identifiers, and it retrieves or updates the requested record.

-   **[Give Guest Users Access to Read Records](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-give-guest-users-read-access-to-records.md)**  


    When you allow guest users access to read record data, you expose your data to the public. Review our guidelines, and design your implementation to allow the necessary access to guest users without compromising your data.

-   **[Give Guest Users Access to Create Records](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-give-guest-users-access-to-create-records.md)**  


    So guest users can create object records, configure the guest user profile to include create access for the desired object.

-   **[Give Guest Users Access to Update Records](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-give-guest-users-access-to-update-records.md)**  


    To allow guest users to update records, perform the action in the system context without sharing. Before you allow a user to update a record, verify an encrypted token previously provided to the user as a best practice. To ensure that it’s the correct record, verify information about the record, such as its creator.


