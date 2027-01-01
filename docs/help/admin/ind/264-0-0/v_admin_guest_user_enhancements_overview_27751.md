---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8da3ee67d8773f454a66617183816683ee205cc8a650175efc48af0c7b19993
title: Guest User Enhancements Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_guest_user_enhancements_overview_27751.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_guest_user_enhancements_overview_27751.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efa8f08d0d0be65bab2e690df8ace7aaebbf8b17223332aadb33d17c8157e088
description: Improve data security for orgs that leverage guest users in Communities or Sites.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Guest User Enhancements Overview

Improve data security for orgs that leverage guest users in Communities or Sites.

For Vlocity security improvements, read Guest User Technical Details.

## Who Is Affected

If you have [Salesforce Communities](https://help.salesforce.com/s/articleView?id=sf.networks_resources.htm&language=en_US) or [Salesforce Sites](https://help.salesforce.com/s/articleView?id=sf.sites_overview.htm&language=en_US), check whether you have enabled Public Access ([Guest User](https://help.salesforce.com/s/articleView?id=sf.networks_public_access.htm&language=en_US)). If yes, you are affected by these changes and need to understand the details.

## What’s the Problem

The guest user was intended to access public information in a customer’s site and maybe generate some public data, such as public message posts, chat, Q&A, public information search, knowledgebase, etc.

But as customer implementations and Vlocity started using the guest user for anonymous journeys that require capturing user information in Salesforce ( such as e-commerce, quotes, sales, etc.), security required additional custom capabilities. These capabilities included API gateways and the complex management of org-wide defaults that affected both authenticated external users and the guest user.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

Understanding the security problems is essential to ensure you implement a secure solution when using the guest user.

The guest user profile has two security gaps:

- The same user — From a Salesforce point of view, all guest users are the same user.
- Sequential ID — Salesforce IDs are sequential and can be guessed.

As a result, a hacker can access other guest user records if the implemented API is not designed securely. If you implement an API (Apex REST or remote access) that a guest user can call and you rely only on CRUD and sharing rules for security, you won’t be able to secure this data. So, a guest user will have access to all guest user data as they are the same user from a Salesforce point of view.

## What Salesforce is Doing

Salesforce is closing the two security gaps of the same user profile and sequential IDs.

Same User— Salesforce is enforcing the "least privilege" principle.

- The guest user profile has a separate organization-wide default (OWD) from external users, and it will be always private.
- Guest users can’t own any record and can’t access any record by default.
- Guest users can create records but can’t read, update, or delete records by default.

Sequential ID — Salesforce recommends the "reduce attack surface" principle.

- Use a single entry point for record access (setter/getter).
- Salesforce recommends (but does not enforce) that developers encrypt and decrypt the IDs.
    
    - This is where customer’s implementation requires attention and should follow the recommended best practices because encryption and decryption are the responsibility of the customer's implementation.
    - Several Vlocity APIs have been updated in Spring '20 Minor Release to follow these best practices. But, since they are used with custom APIs, Vlocity also exposes a UserSecurity classUserSecurity Class to help you manage the encryption and decryption.
- Another option is to add a custom field in the objects that are required for the guest user and to generate a secure non-sequential ID. (For example, use the Crypto.GenerateAESKey and encode as hex or URL safe.) Then, only use this new secure ID instead of the encrypted record ID. This would be more performant, scalable, and easier to manage and code than the using encryption/decryption in all API because the hit is only when creating a new record. But the Vlocity APIs (such as the Cart-based or Digital Commerce APIs) still require the encrypted ID to work as Vlocity follows the Salesforce recommended solution.

After the updates, Salesforce still can’t differentiate guest users. As a result, any privilege given to a guest user applies to all guest users. The ID encryption prevents a guest user from accessing other guest user's records. Sharing rules do not prevent access but, in fact, grant access.

> "Any record modification needs for Guest Users should be addressed by executing such updates in Apex methods that reside in classes running in ‘without sharing’ mode, coupled with encryption/decryption of resources. This approach has been deemed most secure by Salesforce."

- **[Guest User Technical Details](https://help.salesforce.com/s/articleView?id=ind.v_admin_guest_user_technical_details_27809.htm&release=264.0.0&type=5)**  
    To implement guest user support, review the security considerations and requirements for rule sharing and using the system mode.
- **[Guest User Enhancements with Vlocity Products](https://help.salesforce.com/s/articleView?id=ind.v_admin_guest_user_enhancements_with_vlocity_products_27917.htm&release=264.0.0&type=5)**  
    The guest user is part of several use cases in Vlocity, from anonymous e-commerce to insurance quotes. Vlocity products have been enhanced to follow Salesforce guidance.
- **[Vlocity Encryption Solution](https://help.salesforce.com/s/articleView?id=ind.v_admin_vlocity_encryption_solution_28346.htm&release=264.0.0&type=5)**  
    Vlocity provides an encryption solution that follows Salesforce recommendations and that customers can leverage in their custom implementation. You don’t need to understand encryption, encoding, key management, and other technical aspects because Vlocity abstracted all that for you.