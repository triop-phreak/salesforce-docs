---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0034aeb17b4562699c343d4898838175d4861724ffd83382c28e58c39f5daaa
title: DevOps Center Custom Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/devops-center-dev-customobjects.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-customobjects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d4a431b9e3d0902561adcd34cabe6b4edc2d6cc751d8c31d0329badb157b03a
products:
  - Salesforce Platform
---

# DevOps Center Custom Objects

The DevOps Center data model includes several custom objects.

-   **[Async Operation Result (sf_devops__Async_Operation_Result__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__async-operation-result__c.md)**  


    Represents the communication bridge between the Heroku app and DevOps Center. DevOps Center creates an instance of Async Operation Result when it delegates certain asynchronous operations to the Heroku app. These operations include merging branches in the source control repository (also called version control system, or VCS) and deploying metadata to environments. This object is available in orgs that have DevOps Center installed.

-   **[Back Sync (sf_devops__Back_Sync__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__back-sync__c.md)**  


    Represents the synchronization between a DevOps Center user’s development environment and the first pipeline stage’s branch. In particular, this object tracks when the synchronization happened and the records of the Source Member Reference object that the synchronization can ignore. This object is available in all orgs that have DevOps Center installed.

-   **[Branch (sf_devops__Branch__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__branch__c.md)**  


    Stores the state of a branch in the source control repository (also version control system, or VCS). In the DevOps Center object model, this object is a child of the Repository where the branch lives. Work Item and Pipeline Stage records refer to this object. This object is available in all orgs that have DevOps Center installed.

-   **[Change Bundle (sf_devops__Change_Bundle__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__change-bundle__c.md)**  


    A collection of Work Item records that are promoted as a single unit to the next pipeline stage. This collection helps ensure a consistent merge and deployment of the metadata as it moves through the release pipeline. This object is available in all orgs that have DevOps Center installed.

-   **[Change Bundle Install (sf_devops__Change_Bundle_Install__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__change-bundle-install__c.md)**  


    Represents the deployment of the metadata components associated with a change bundle into an environment. This object is available in all orgs that have DevOps Center installed.

-   **[Change Submission (sf_devops__Change_Submission__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__change-submission__c.md)**  


    Represents a change that was submitted (committed) to the work item feature branch. The change includes relevant metadata files. This object is available in all orgs that have DevOps Center installed.

-   **[Deploy Component (sf_devops__Deploy_Component__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__deploy-component__c.md)**  


    Stores the aggregated set of metadata components that must be deployed as part of a promotion. Includes the metadata components of all the work items associated with the promotion. The Deploy Component object is a child of Deployment Result. This object is available in all orgs that have DevOps Center installed.

-   **[Deployment Result (sf_devops__Deployment_Result__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__deployment-result__c.md)**  


    Contains information from DevOps Center to the Heroku application about how to execute a metadata deployment to an environment, such as the Apex tests and test level. After the deployment completes, this object then stores information about the deployment, such as the deployment ID and completion date. See [How Promotions Work](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-promotions.md) for more information. This object is available in all orgs that have DevOps Center installed.

-   **[Environment (sf_devops__Environment__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__environment__c.md)**  


    Represents a connection from DevOps Center to an environment, which currently can be only a Salesforce org. Developers use development environments to do their work. Each pipeline stage has an associated environment. This object is available in all orgs that have DevOps Center installed.

-   **[Hidden Remote Change (sf_devops__Hidden_Remote_Change__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__hidden-remote-change__c.md)**  


    Used to hide a Remote Change record from a work item. A sample use case is when a feature branch associated with the work item has a `.forceignore` file that excludes the metadata represented by the Remote Change record. See [How DevOps Center Keeps Track of User Changes](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-workitem.md) for more information. This object is available in all orgs that have DevOps Center installed.

-   **[Merge Result (sf_devops__Merge_Result__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__merge-result__c.md)**  


    Contains information from DevOps Center to the Heroku application about the source control branch to merge as part of a promotion. When the merge completes, this object then stores information about the merge, such as the ID of the merge and when it happened. This object is available in all orgs that have DevOps Center installed.

-   **[Object Activity (sf_devops__Object_Activity__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__object-activity__c.md)**  


    Represents an activity by one of the DevOps Center custom objects. Object Activity records determine the items that are listed in the Activity Histories of work items and pipelines. When DevOps Center performs an operation, it creates an activity record and inserts it in the appropriate user interface view; each activity references the associated custom object. For example, when a user promotes a work item, DevOps Center inserts a promotion initiation activity in the work item Activity History; the activity references the Work Item and Pipeline Stage objects. When the promotion terminates, DevOps Center inserts a second activity that references the same two objects and Async Operation Result. This object is available in all orgs that have DevOps Center installed.

-   **[Pipeline (sf_devops__Pipeline__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__pipeline__c.md)**  


    Represents a collection of Pipeline Stage records that together make up the DevOps Center release pipeline in a project. This object is available in all orgs that have DevOps Center installed.

-   **[Pipeline Stage (sf_devops__Pipeline_Stage__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__pipeline-stage__c.md)**  


    Represents a connection from a pipeline to an environment; the collection of all pipeline stages in a project make up the release pipeline. This object is available in all orgs that have DevOps Center installed.

-   **[Project (sf_devops__Project__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__project__c.md)**  


    Represents the parent of all DevOps Center custom objects. See [Understand the DevOps Center Data Model](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-datamodel.md) for more information. This object is available in all orgs that have DevOps Center installed.

-   **[Remote Change (sf_devops__Remote_Change__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__remote-change__c.md)**  


    Represents a change to an environment that’s connected to DevOps Center. In particular, a Remote Change record represents an accumulation of operations on a particular piece of metadata. DevOps Center presents this change to the user so they can pull it into their work item and commit it to the associated feature branch. See [How DevOps Center Keeps Track of User Changes](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-workitem.md) for more information. This object is available in all orgs that have DevOps Center installed.

-   **[Repository (sf_devops__Repository__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__repository__c.md)**  


    Represents a specific location in a source control system where the metadata for a project is stored. Multiple projects can reference the same repository. This object is available in all orgs that have DevOps Center installed.

-   **[Source Member Reference (sf_devops__Source_Member_Reference__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__source-member-reference__c.md)**  


    Represents a copy of the relevant information from a SourceMember Tooling API record in a development environment. DevOps Center copies this data to track the metadata changes that a user hasn’t yet pulled into their work item. Copying the data also makes computing Remote Change records more efficient. See [How DevOps Center Keeps Track of User Changes](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-workitem.md) for more information. This object is available in all orgs that have DevOps Center installed.

-   **[Submit Component (sf_devops__Submit_Component__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__submit-component__c.md)**  


    Represents a metadata component that was committed to a feature branch in the source control repository. The commit can be initiated in one of two ways, either from within DevOps Center or directly in the source control repository. Each metadata component that’s part of the commit must also be deployed to an environment, and DevOps Center uses the Submit Component object to model the metadata. The Submit Component object is a child of Change Submission. This object is available in all orgs that have DevOps Center installed.

-   **[VCS (sf_devops__Vcs__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__vcs__c.md)**  


    Represents a supported source (version) control system. This object is available in all orgs that have DevOps Center package version 8.2 and later. Available in API version 62.0 and later.

-   **[VCS Synch State (sf_devops__Vcs_Synch_State__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__vcs-synch-state__c.md)**  


    Represents the synchronization state between DevOps Center and the source (version) control system. DevOps Center uses this object to track all synchronization events to ensure that DevOps Center is working with the latest version of the code in the source control repository. This object is available in all orgs that have DevOps Center package version 8.2 and later. Available in API version 62.0 and later.

-   **[Work Item (sf_devops__Work_Item__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__work-item__c.md)**  


    Represents a collection of metadata changes in a project. A work item can be associated with an environment in which the work is performed. If it’s not connected to an environment, the VCS Event object handles the changes. A work item goes through a number of development lifecycle stages until all development work is complete and the work item is part of the release pipeline. This object is available in all orgs that have DevOps Center installed.

-   **[Work Item Promote (sf_devops__Work_Item_Promote__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/custom-objects/sforce-api-objects-sf-devops__work-item-promote__c.md)**  


    Represents the unbundled promotion of a work item to the next stage in a pipeline. See [Unbundled Promotions: A Deeper Look](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-promotions-unbundled.md) for more information. This object is available in all orgs that have DevOps Center installed.


