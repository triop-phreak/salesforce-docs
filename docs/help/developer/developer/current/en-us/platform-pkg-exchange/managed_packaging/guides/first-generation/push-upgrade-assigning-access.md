---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cddbe89851492fa1da3319c7c5b1561ed09f57d2d2bfaeab0e4e60809d1151a2
title: Assign Access to New and Changed Features in First- and Second-Generation Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/push-upgrade-assigning-access.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/push-upgrade-assigning-access.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a22041d3660b696e29b7e15bcb28970b5c8e2191b08c02f7f93682a5bf2a5a27
products:
  - AppExchange
---

# Assign Access to New and Changed Features in First- and Second-Generation Managed Packages

Determine how to provide existing non-admin users access to new and changed features. By default, any new components included in the push upgrade package version are assigned only to admins.

| If the push upgrade includes:     | We recommend you:                                                                                                                                                                                                                                                                              |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| New features                      | Notify admins about the changes the upgrade introduces, and ask them to assign permissions to all users of the package. This approach allows admins to choose when to make the new features available.                                                                                         |
| Enhancements to existing features | Include a post-install script in the package that assigns permissions to the new components or new fields automatically. This approach ensures that current users of the package can continue using features without interruption. Post-install scripts aren’t available to unlocked packages. |
