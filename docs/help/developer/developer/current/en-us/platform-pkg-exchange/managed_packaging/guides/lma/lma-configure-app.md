---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c9e0f6d6c9fc42e5ab2bd96dacb234541c611d095883c88867c3fb7e240bd81
title: Configure Permissions for the License Management App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/lma/lma-configure-app.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-configure-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2ce0fb9f25f5dcb17920a1c58a43e420a7f44403848013f1af50c6b7e730723
products:
  - AppExchange
---

# Configure Permissions for the License Management App

Determine who needs access to the License Management App (LMA), and set object permissions. Consider using a permission set to assign user permissions.

## Before You Begin

Ensure that you:

- Install the LMA.
- Connect your packaging org (for 1GP) or your Dev Hub org (for 2GP) to the AgentExchange Partner Console.
- Associate your package with the LMA.

1.  Set object permissions for the license, package, and package version custom objects.

    | Custom Object   | Object Permissions                                                                                                       |
    | --------------- | ------------------------------------------------------------------------------------------------------------------------ |
    | License         | To view license records, assign READ permissions. To modify license records, assign READ and EDIT permissions.           |
    | Package         | To view package records, assign READ permissions. To modify package records, assign READ and EDIT permissions.           |
    | Package Version | To view package version records, assign READ permissions. We recommend leaving all package version records as read-only. |

2.  Set field-level security in user profiles or permission sets.

    | Custom Object   | Field-Level Permissions    |
    | --------------- | -------------------------- |
    | License         | Make all fields read-only. |
    | Package         | Make all fields read-only. |
    | Package Version | Make all fields read-only. |

3.  Add related lists to page layouts.

    | To enable...                                                            | Add the Licenses related list to the... |
    | ----------------------------------------------------------------------- | --------------------------------------- |
    | License managers to view the licenses associated with a particular lead | Lead page layout                        |
    | LMA users to view the licenses associated with a particular account     | Account page layout                     |
    | LMA users to view the licenses associated with a particular contact     | Contact page layout                     |

- **[Assign Permissions to the Subscriber Support Console](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-subscriber-org-permissions.md)**


    Create a permission set to provide users access to the Subscriber Support Console.
