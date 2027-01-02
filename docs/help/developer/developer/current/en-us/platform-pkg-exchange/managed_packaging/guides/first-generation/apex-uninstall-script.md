---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc5c75c21ae10fb2a1b360339d5649b804aa7a98526c4746b7361170ea59a669
title: Run Apex on Package Uninstall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/apex-uninstall-script.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/apex-uninstall-script.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aef7b697a31ca0c3fb033a62243f2df44949e10af9bc4f87f7ad8889de07f016
products:
  - AppExchange
---

# Run Apex on Package Uninstall

App developers can specify an Apex script to run automatically after a subscriber uninstalls a managed package. This script makes it possible to perform cleanup and notification tasks based on details of the subscriber’s organization. For simplicity, you can only specify one uninstall script. It must be an Apex class that is a member of the package.

The uninstall script is subject to default governor limits. It runs as a special system user that represents your package, so all operations performed by the script appear to be done by your package. You can access this user by using UserInfo. You can only see this user at runtime, not while running tests.

If the script fails, the uninstall continues but none of the changes performed by the script are committed. Any errors in the script are emailed to the user specified in the **Notify on Apex Error** field of the package. If no user is specified, the uninstall details are unavailable.

The uninstall script has the following restrictions. You can’t use it to initiate batch, scheduled, and future jobs, to access Session IDs, or to perform callouts.

- **[How Does an Uninstall Script Work?](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/apex-uninstall-script-intro.md)**


    An uninstall script is an Apex class that implements the `UninstallHandler` interface. This interface has a single method called `onUninstall` that specifies the actions to be performed on uninstall.

- **[Example of an Uninstall Script](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/apex-uninstall-script-create.md)**


    This sample uninstall script performs the following actions on package uninstall.

- **[Specifying an Uninstall Script](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/apex-uninstall-script-specify.md)**


    After you’ve created and tested the uninstall script and included it as a member of your package, you can specify it in the **Uninstall Script** lookup field on the Package Detail page.
