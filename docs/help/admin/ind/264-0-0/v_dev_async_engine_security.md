---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45977a41ccf09fc915eb9e6417d8933ecab5d234f4621fb06dba8786c3fb0278
title: Security of the Async Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9de2512ed9c4008960b917ce30f9bb5bec36cbc278e26b83cedc2d51faea9eaf
description: This section provides an overview of the security design of the Async Engine and how to create solutions that are secure by design.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Security of the Async Engine

This section provides an overview of the security design of the Async Engine and how to create solutions that are secure by design.

## Injection

The Async Engine allows you to execute any Apex class in your org. The details of the Apex class, such as the class and method name, are passed as input parameters. As a result, ensure that you only supply this information in code that runs in a secure environment such as Salesforce or your internal server. Don’t provide this custom process Apex class details using an external system such as a browser or mobile application to ensure that an end user can’t alter this information. Ensure that you provide the Apex class details and any sensitive information to the Async Engine server-side. Do this by creating a custom API that is either VIP or Apex that accepts the specific input parameters that you request from the end user. For all other required input parameters, request for the information server-side either by coding the values in your solution or retrieving it using the server.

![Async Engine Secure API Pattern diagram.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/async_engine___security.png)

To keep your org secure, use and grant access to servers that use the Async Engine as follows:

1. Turn on the OmniStudio security settings:
    
    1. VIP/DR Security Setting. Also ensure that the DefaultRequiredPermission is set.
    2. ApexClassCheck is Set to true
2. Create a Custom API as an entry point. This API can be either a VIP or Apex (REST, Remote Action, Aura Enabled, and so on).
3. Grant the user access to the entry point Custom API by granting the user access to the VIP or Apex class. Don’t grant access to other Apex classes used by the Async Engine or any custom processes that you created for your solution.
4. Much like standard Salesforce solution development, grant access to the required security items that your custom process uses. For example, OWD and CRUD. The Async Engine will call your custom process and the security of your custom process is your responsibility as with standard Salesforce solution development.

## User Context (e.g. Record Access and CRUD)

The Async Engine uses Platform Events to work around the limitations of Async Apex. Due to using Platform Events, custom processes execute either as an automated process or as a user that you can define. For more information, see [Configure the User and Batch Size for Your Platform Event Trigger](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_trigger_config.htm). You cannot define different users for different Async processes in an org. There can only be one user or automated process to execute your custom processes.

To execute different custom processes, you configure the record access, sharing, CRUD, and any other security configurations for this user. Since this user can have access to a variety of different functions, ensure that this user is only used for Async Processes. Ensure that you configure security and access checks at your custom API entry point. Your solution should only execute if the user has required access rights to ensure that the custom process has the access rights.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Do not modify the batch size. The batch size is set to meet the design of the Async Engine. Only change the user from the Automated Process if it's required to control access rights.

## Manage the Async Engine Using Users and Permission Sets

The Async Engine provides 3 permissions sets to administer your org:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

- Don't change the OWDs - Changing org-wide defaults for the Async Engine objects for any user isn't required. The code executes correctly and has access to the required Async Engine records. Don’t change the Async Engine Objects OWD or create any sharing rules or sets.
- Don't change CRUD - Changing the CRUD for the Async Engine objects for any user isn't. The code executes correctly and has access to the required Async Engine objects and fields.
- Don't grant Apex access to the Async Engine Apex classes - Instead use permission sets to grant access to Admins, Developers, and Internal Secure Systems.

1. Async\_Engine\_Develop\_and\_Manage\_Design - Add this permission set to Administrators and Developers that need access to the Async Engine. This permission set grants access to the Tab/UI, APIs, and CRUD required to manage the Async Engine. DO NOT grant this permission to end-users or integration users!
2. Async\_Engine\_APIs\_Run - Add this permission set to secure integration users or systems that require direct access to the Async Engine via REST API. DO NOT grant this permission to end users!
3. Async\_Engine\_VOI\_Run - Add this permission set to secure integration users or systems that require direct access to the Async Engine via Vlocity Open Interface (REST or Remote Action). DO NOT grant this permission to end users!
4. AsyncProcess\_\_c - Add this permission set, referring to this [Jobs to AsyncEngine](https://help.salesforce.com/s/articleView?id=ind.security_enhancements_for_standard_user_profiles_in_cme_managed_package.htm&language=en_US) to allow the user to submit jobs to AsyncEngine!