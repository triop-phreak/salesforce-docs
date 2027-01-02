---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65472f92ac2b4344fac85d5e41b7a90a72c8f4ceb7ec61fef7dcfb09e31b1ace
title: Data Deployment Tools
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-d2c-comm-data-deployment-tools.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-data-deployment-tools.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0c4084b44237c88ea4d301d8b7116ab6a26a2a8552e3c6449506eb2f166fc59
products:
  - B2B Commerce
---
# Data Deployment Tools

Salesforce provides several tools for metadata deployment. Many deployment tools integrate with
[_Salesforce DevOps Center_](https://help.salesforce.com/s/articleView?id=platform.devops_center_overview.htm&type=5). DevOps Center is a change and release management tool.
Here's an overview of the most commonly used migration tools.

## Change Sets

Change sets is a Salesforce-native feature that transfers metadata between connected Salesforce orgs, such as from a source org to a target org. While not as robust and efficient as other tools, the feature is available to admin-level users through the Commerce setup UI. You can integrate change sets with the Salesforce DevOps Center to initiate and coordinate Change Sets between developers using command line UI and the declarative sets created by administrator level users. This approach offers a starting point for many organizations in using DevOps Center to manage metadata deployment.

The change sets feature doesn’t require additional installation. It’s limited to organizations with established Salesforce relationships (like sandboxes and their production org).

## Metadata API, Salesforce CLI (Command-Line Interface)

[Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm) is often used in complex deployments to retrieve, deploy, create, update, or delete customization information in Salesforce. It’s the backbone of many deployment processes. You can use it programmatically or through tools that provide a user interface for it, such as Salesforce CLI or Salesforce DevOps.

[Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.250.0.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_top.htm), which is part of Salesforce DX, is a command-line tool that supports both Metadata API and newer Salesforce DX commands. Salesforce DX is a suite of tools that facilitates a source-driven development approach, enabling developers to use scratch orgs for development and testing. With Salesforce DX, you can move metadata and code between orgs and their version control system and use packages for deploying metadata. Unlocked packages, in particular, are a part of the Salesforce DX offering and are designed to help modularize and deploy metadata and code. Salesforce DX integrates with Salesforce DevOps Center and other version control tools.

## DigitalExperienceBundle and DigitalExperienceConfig for Enhanced LWR Sites

Use the [DigitalExperienceBundle](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_digitalexperiencebundle.htm) and DigitalExperienceConfig metadata types when you’re working with Salesforce Commerce enhanced LWR sites. These metadata types support deploying the metadata elements of a Salesforce Commerce store experience, including pages, layouts, themes, navigation menus, and site configurations.

The DigitalExperienceBundle metadata type ensures consistency and reduces the risk of manual errors during deployment. This approach offers a more controlled and reliable way to handle changes across different environments, from development to testing and production. It also supports a modern development approach that includes version control, collaborative development practices, and automated deployment pipelines.

The experience bundle metadata deployment process involves extracting the metadata from the source environment. Use Salesforce DX, Metadata API, change sets, or a third-party deployment tool, and then deploy to the target environment.

## ExperienceBundle for LWR Sites

Use the [ExperienceBundle](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_experiencebundle.htm) metadata type when you’re working with Salesforce Commerce LWR sites. The deployment process ‌involves extracting the metadata from the source org using Salesforce DX, change sets, or a third-party deployment tool, and then deploying it to the target org. Follow Salesforce’s best practices for deployment, and test thoroughly in the source org before deploying to the target org.

## DevOps Center

[DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_overview.htm&type=5) is a change and release management tool. You can use deployment tools with DevOps Center to deploy metadata between Salesforce environments. With DevOps Center your developers work in a repeatable and scalable way, whether you use declarative builders or write code in Salesforce Extensions for VS Code.

These DevOps Center practices and tools are commonly used to deploy metadata in Salesforce.

- Version control systems like Git track changes in metadata and source code, allowing teams to collaborate more effectively. By using branches, tags, and commits, teams can manage development efforts and merge changes in a controlled manner.
- Continuous integration tools, such as Jenkins, Bamboo, or GitLab CI, automate testing and building metadata changes. These tools can run tests every time a change is made to the codebase, ensuring that issues are caught early.
- Continuous delivery tools automate the deployment of metadata changes to various Salesforce environments. These tools ensure that new features, bug fixes, and updates are delivered quickly and reliably.

## Third-Party Deployment Tools

Numerous third-party tools that can help with metadata deployment are available. Many third-party options also integrate with Salesforce DevOps, such as Gearset, Copado, Flosum, and AutoRABIT. These tools provide user-friendly interfaces and features to manage the deployment process effectively.
