---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 380aaa7bffee3ab3abf7f9f4da753721d8938287d0f3f96d2cdc93f1d87c1c17
title: Understand the DevOps Center Data Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/devops-center-dev-datamodel.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-datamodel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: addb9061a4e9f33a567631539b9dac6514f4e73870b46e1e717750761b409230
products:
  - Salesforce Platform
---

# Understand the DevOps Center Data Model

The DevOps Center object model consists of custom objects that are created when you install the DevOps Center managed package in an org. The top object is Project, which is the direct or indirect parent of almost all other objects. The only exception is Repository, which one or more projects reference.

**note:** For easier reading, this guide typically refers to objects and fields by their labels rather than their API names. For example, the guide refers to the object Async Operation Result rather than `sf_devops__Async_Operation_Result__c` and to its field Error Details rather than `sf_devops__Error_Details__c`. See the [custom objects reference section](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-customobjects.md), which lists the objects by label, with their API name in parentheses. Also, when referring to the object, the name is capitalized (Project). When referring to the DevOps Center feature that the object represents, the guide uses lower case (project).

This diagram shows many of the foundational objects in the DevOps Center object model; not all objects are shown.

![High-level relationship diagram of the foundational custom objects in the DevOps Center object model.](https://developer.salesforce.com/media/devops-center-dev/devops_center_dev_main.png)

These three objects have direct relationships to the Project object:

-   Work Item—Represents a collection of metadata changes. When the user connects the work item to a development environment in DevOps Center (rather than developing and committing externally in the source control repository), the Work Item object references an Environment object. When the work item is promoted, the referenced environment is where the development work was previously done for that item. A single project can have multiple work items.
-   Pipeline—Represents the release pipeline. A Pipeline object has one or more Pipeline Stage child objects that represent the stages of the pipeline, such as integration, UAT, and release. The pipeline stages are in a specific order, with the production stage always occurring last. Currently, a project can have only one pipeline.
-   Environment—Represents an environment in which development work or testing of the promoted work is done. Projects, work items, and pipeline stages all have direct relationships with environments. Projects have multiple child environments, but work items and pipeline stages each reference only one environment. Currently, the only type of environment is a Salesforce org.

The DevOps Center object model uses validation rules to enforce that all references to work items, environments, pipeline stages, and so on, are contained within a single project. For example, when a work item is promoted to a new pipeline stage, the work item and pipeline stage must both be part of the same project. You can’t connect a work item in one project to an environment that’s connected to a different project.

-   **[How DevOps Center Uses Asynchronous Operations](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-asynch.md)**  


    The custom objects that make up the DevOps Center object model live in the org in which you installed the DevOps Center managed package. But many of the operations that DevOps Center performs happen outside this org.

-   **[How DevOps Center Keeps Track of User Changes](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-workitem.md)**  


    When a DevOps Center user is connected to a development environment, it tracks the changes the user makes to the environment. This tracking allows DevOps Center to later commit the changes to the source control repository for review.

-   **[How Promotions Work](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-promotions.md)**  


    Show the objects involved when a user does an unbundled or bundled promotion.


