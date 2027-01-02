---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5ac925ffeb1a49205f08245e1261fbc435de8a4752087f02a0747afedf0eca8
title: Continuous Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/ci/sfdx-dev-ci.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ci.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c5788654b97650b0e7b4dc83191443d950b582cb74eb21f1db5132846fd4312
products:
  - Salesforce Platform
---

# Continuous Integration

Continuous integration (CI) is a software development practice in which developers regularly integrate their code changes into a source code repository. To ensure that the new code does not introduce bugs, automated builds and tests run before or after developers check in their changes.

Many third-party CI tools are available for you to choose from. Salesforce DX easily integrates into these tools so that you can set up continuous integration for your Salesforce applications.

- **[Continuous Integration Using CircleCI](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ci-circle.md)**


    CircleCI is a commonly used integration tool that integrates with your existing version control system to push incremental updates to the environments you specify. CircleCI can be used as a cloud-based or on-premise tool. These instructions demonstrate how to use GitHub, CircleCI, and your Dev Hub org for continuous integration.

- **[Continuous Integration Using Jenkins](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ci-jenkins.md)**


    Jenkins is an open-source, extensible automation server for implementing continuous integration and continuous delivery. You can easily integrate Salesforce DX into the Jenkins framework to automate testing of Salesforce applications against scratch orgs.

- **[Continuous Integration with Travis CI](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ci-travis.md)**


    Travis CI is a cloud-based continuous integration (CI) service for building and testing software projects hosted on GitHub.

- **[Sample CI Repos for Org Development Model](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ci-org-dev-repos.md)**


    Get started quickly with CI by cloning a sample repository from your vendor of choice. Each repo has a sample configuration file and a comprehensive README.md with step-by-step information.

- **[Sample CI Repos for Package Development Model](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ci-package-dev.md)**


    Get started quickly with CI by cloning a sample repository from your vendor of choice. Each repo has a sample configuration file and a comprehensive README.md with step-by-step information.

**See Also**

- [_Salesforce Help:_ Install and Configure DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup.htm&type=5)
- [_Salesforce Help:_ Manage and Release Changes Easily and Collaboratively with DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_overview.htm&type=5)
