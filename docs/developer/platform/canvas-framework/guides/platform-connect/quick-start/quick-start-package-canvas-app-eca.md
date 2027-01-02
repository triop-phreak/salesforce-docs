---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2bcb268c3bd8d43777c328434d25e724f26ba660ec2d0d8b1e9800bc1acf6bd
title: Package the External Client App for Canvas
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/quick-start/quick-start-package-canvas-app-eca.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-package-canvas-app-eca.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d27a60d4f722cd50bf4e96b7162a106d17f93fccf9716e8185ecced0b41d8d06
products:
  - Salesforce Platform
---

# Package the External Client App for Canvas

After you created the canvas app, tested it in the Canvas App Previewer, and deployed it to Heroku, you’re ready to package and distribute it.

Package an external client app for your canvas integration by creating a second-generation managed package (managed 2GP) using Salesforce CLI commands from a Salesforce DX project.

1.  [Configure default settings for a packaged external client.](https://help.salesforce.com/s/articleView?id=xcloud.configure_package_defaults_for_an_external_client_app.htm) The default values display in the policies tab on a distributed external client app and can be edited by admins.

2.  [Enable a Dev Hub org with a namespace prefix.](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_before.htm) The Dev hub org becomes the owner of your managed 2GP. A namespace is assigned to the package at the time that it’s created, and can’t be changed.

3.  [Configure a Salesforce DX project for external client apps.](https://help.salesforce.com/s/articleView?id=xcloud.configure_sfdx_for_external_client_apps.htm) With a Salesforce DX project, you use command-line interface (CLI) commands to work with your Salesforce org.

4.  [Create a 2GP managed package using CLI commands.](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev_2gp_developing_2gp_packages.htm) You can also create versions of the package to manage your changes and track what’s different each time you release or deploy.

5.  [Install a managed 2GP in a scratch org to test the package.](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_install_upgrade.htm) You can install or uninstall a managed 2GP using a Salesforce CLI command, or from the Setup page.

6.  [Distribute and release the managed 2GP.](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_create_pkg_ver_promote.htm) A new managed 2GP version is marked as beta when you create it. You can create multiple versions before creating a version that’s ready to be released and distributed.


You can configure the canvas settings before or after creating the external client app. After the canvas setting is created, it can only be disabled or enabled. The canvas setting can’t be deleted from Setup. However, you can delete the setting from the package.

**See Also**  


-   [Package an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.configure_packageable_external_client_apps.htm)
-   [Workflow for Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_workflow.htm)

