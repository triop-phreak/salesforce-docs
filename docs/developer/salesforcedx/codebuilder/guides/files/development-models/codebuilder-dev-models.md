---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2035986b7ada6985741144ece9ba4677e5fa5212ee4bd478687c932712d538d4
title: Salesforce Development Models
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/codebuilder/guides/files/development-models/codebuilder-dev-models.md
canonical_url: https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-dev-models.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1c9200d04300f243613044281a2a1f02d7c30078fe8f6893468824756fe9d23
products:
  - Agentforce
---
# Salesforce Development Models

Salesforce Developer Experience (DX) is a way to manage and develop apps on the Lightning Platform across their entire lifecycle. It enables source-driven development, team collaboration with governance, and new levels of agility for custom app development on Salesforce.

Salesforce DX supports Org Development and Package Development models to authorize, create, and deploy code in your project. Both models work with a source control repository to store changes and project files. The models differ in the way that you deploy, test, and release code. Controlling change is a significant deal in software development, and you can choose the development model that best suits your situation if you understand your options.

- **Org Development Model**: Allows you to work with orgs that don’t have source tracking, such as non-source tracked sandboxes, Developer Edition (DE) orgs, Trailhead Playgrounds, or even a production org to retrieve and deploy code directly.
- **Package Development Model**: Allows you to create self-contained applications or libraries that are deployed to your org as a single package. These packages are typically developed against source-tracked orgs, such as scratch orgs. This development model uses source tracking, and continuous integration and deployment.

Choosing which model works for you depends on a number of factors:

- The complexity of the change.
- The size of the team involved in development and their skill level.
- The metadata you work on.

The choice of Development model determines your path from development to deployment. Each development model has its pros, cons, and limitations. In choosing which option to use for a specific deployment, weigh your objectives, your team’s skills, and limitations in Salesforce. You can use different approaches for different projects, or even blend approaches on a single project.


## See Also

- [Org Development Model](https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-org-dev-model.md)
- [Package Development Model](https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-package-dev-model.md)
