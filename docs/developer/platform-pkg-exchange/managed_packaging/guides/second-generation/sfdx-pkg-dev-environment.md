---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de88bf767c71b44e8355bd14776acb345280aa3f2b13e410949c9962a7aeb7e4
title: Set Up Your Development Environment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/sfdx-pkg-dev-environment.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-pkg-dev-environment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc9d442cae506a9a63e8284f6ab3cc0e638ba7fbbf64c0d5fac59dbb51a88591
products:
  - AppExchange
---

# Set Up Your Development Environment

Second-generation managed packaging uses Salesforce DX developer tools. Ensure that you have the required tools and orgs installed and enabled.

You use these tools for managed 2GP package development.

- [Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm), a rich set of commands to execute different packaging operations like package creation and package install
- A source control system of your choosing
- A Dev Hub org
- [Salesforce Extension for Visual Studio Code](https://developer.salesforce.com/tools/vscode/en/vscode-desktop/install) (optional), an IDE designed to facilitate the development of Salesforce components

## Use the Dev Hub to Keep Track of Package Development

Your Dev Hub is the designated place to find and manage all your managed 2GP packages, scratch orgs, and namespaces. After you enable the Dev Hub setting on a Salesforce org, that Dev Hub becomes the owner of every managed 2GP package you create.

All Salesforce ISV and OEM partners should designate their Partner Business Org as their Dev Hub org. A Partner Business Org (PBO) is the production org where Salesforce Partners run their business.

- **[Enable Dev Hub and Second-Generation Managed Packaging](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-pkg-enable-devhub.md)**


    The Dev Hub lets you create and manage second-generation managed packages and scratch orgs. Your Dev Hub is the designated place to find and manage all your managed 2GP packages, scratch orgs, and namespaces.

- **[Limited Access License for Package Developers](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-pkg-slalf-pkg-dev.md)**


    The Salesforce Limited Access - Free is designed for users whose role is to build customizations or applications. This license provides access to the Dev Hub, development tools, and environments. In the production org, this license restricts access to standard and custom objects. Partner Business Orgs (PBO) include 100 Salesforce Limited Access - Free user licenses.

- **[Add a Limited Access User to Your Dev Hub Org](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-pkg-add-free-license-user.md)**


    Provide your developers access to the Dev Hub and Salesforce DX development tools by adding a user with Salesforce Limited Access - Free license and the Limited Access user profile in your Dev Hub org. Then create and assign them a permission set to the required Dev Hub objects.

- **[Assign Second-Generation Managed Packaging User Permissions](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-pkg-user-permission.md)**


    To create second-generation managed packages and scratch orgs, developers require access to the Dev Hub org. We recommend enabling the Dev Hub in your Partner Business Org (PBO). A Salesforce admin can create a permission set to grant appropriate permissions to the required Dev Hub objects and system permission.
