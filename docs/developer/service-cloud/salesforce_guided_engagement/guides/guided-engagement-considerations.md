---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 380bf5a2266c0e59e912eba3d5439454664a6a3071f80e12b1aea9ae51ad50e9
title: Lightning Flow for Service Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce_guided_engagement/guides/guided-engagement-considerations.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2b36e2a71bcced5347032529ed89bf02f92ea7010a9bbbfb44ef9c926c5fd19
products:
  - Service Cloud
---

# Lightning Flow for Service Considerations

Learn about how packaging, change sets, and the sharing model can impact your Lightning Flow for Service implementation.

- Packaging

    - : When you package up your implementation, the package includes your Actions & Recommendations deployment settings. Any processes and flows that reference flows through RecordActions are also included in the package. For example, if Flow A creates a RecordAction that references Flow B, adding Flow A to a package also adds Flow B to the package.

      When you add your app to the package, here’s what’s included:

      -   All the objects in the app
      -   For each object, the associated page layouts, Lightning pages (including the page with the component), active processes, and quick actions. The package includes the Actions & Recommendations deployment and settings defined in the deployment.
      -   If a deployment references flow actions, those flows are included.

          Make sure that flows in your deployment are active before you create a package. Otherwise, inactive flows in a deployment can cause the package not to install successfully.

      -   If a process includes flow actions, those flows are included.
      -   If an object includes flow quick actions, those flows are included

 - Change Sets

    - : You can add the RecordAction Deployment component to your change sets.

      An option in Process Automation Settings determines whether flows are deployed as active or inactive (see [Deploy Processes and Flows as Active](https://help.salesforce.com/articleView?id=flow_distribute_deploy_active.htm)). Unless the **Deploy processes and flows as active** option is set, your flows are deployed as inactive. After using a change set to move a deployment from a sandbox to production, check to make sure that your flows are active.

 - Sharing Model

    - : Access to the RecordAction object is determined by a user’s access to the associated parent record. This sharing model applies to access in the user interface, API, Bulk API, and Bulk API 2.0.

      -   If the user has read access on the record that the action is associated with, the user can perform all operations (create, read, update, and delete) on the corresponding RecordAction.
      -   If the user doesn’t have read access on the record that the flow is associated with, then the user doesn’t have access to the associated RecordAction.

      When using RecordAction and Salesforce Object Query Language (SOQL), make sure that your queries filter by the parent record. To filter by the parent record, use a where clause for users without Modify All Data permission. Otherwise, the query doesn’t work. If the user has Modify All Data permission, a where clause isn't necessary to filter correctly.

      Here’s an example of a where clause for RecordAction.

      `SELECT {fields} FROM RecordAction WHERE RecordId={ENTITY_ID}`



