---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1ea20e1d03a9810ffef4f5019aa8163a01b0f601875f80eb04b0014a04c04d8
title: Special Behavior in Deployments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/deploy_special_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.deploy_special_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08860834327a9cb6ad245082d9073cb3d839dc99b153d5599235691c870a8f84
description: Use the information here to determine what to include in your deployment and how the changes appear in the destination.
products:
  - Salesforce Platform
release: "264"
---
# Special Behavior in Deployments

Use the information here to determine what to include in your deployment and how the changes appear in the destination.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

The behaviors listed in the Metadata API section apply if you’re using Salesforce Extensions for Visual Studio Code.

- **[Change Set Components](https://help.salesforce.com/s/articleView?id=platform.deploy_special_behavior.htm&release=264.0.0&type=5)**  
    Consider how approval processes, Apex code, custom fields and objects, flows, and other custom components affect your deployment.
- **[Metadata API](https://help.salesforce.com/s/articleView?id=platform.deploy_special_behavior.htm&release=264.0.0&type=5)**  
    The behaviors listed here apply if you’re using Salesforce Extensions for Visual Studio Code.

#### See Also

- [Deploy a Change Set](https://help.salesforce.com/s/articleView?id=platform.changesets_inbound_deploy.htm&release=264.0.0&type=5 "You can deploy the contents of an inbound change set as a whole but not on a component-by-component basis.")
- [Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets.htm&release=264.0.0&type=5 "Use change sets to send customizations from one Salesforce org to another. For example, you can create and test a new object in a sandbox org, then send it to your production org using a change set. Change sets can contain only modifications you can make through the Setup menu. For example, you can’t use a change set to upload a list of contact records. Change sets contain information about the org. They don’t contain data, such as records.")
- [Components Available in Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_about_components.htm&release=264.0.0&type=5 "The components available for a change set vary by experience and edition. Also, some components have dependencies on corresponding features.")
- [Working with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm)

## Change Set Components

Consider how approval processes, Apex code, custom fields and objects, flows, and other custom components affect your deployment.

### Approval Processes

- If the approval page fields include any custom fields on standard objects, manually add those custom fields to outbound change sets. The View/Add Dependencies option for selecting change set components doesn’t include these fields.
- If the approval process references any post templates that contain custom fields, resave those post templates in the originating organization before adding them to the change set. From Setup, in the Quick Find box, enter Post Templates, then select **Post Templates**. For each post template, click **Edit** and then **Save**.
- Change sets don’t include the order of active approval processes from the source. Sometimes it’s necessary to reorder the approval processes in the destination after deployment.
- If you change the Unique Name of an approval process that previously was included in a change set and deployed in another organization, and you resend the approval process via a change set, a new approval process is created upon deployment in the other organization. The previously deployed approval process isn’t modified.

### Apex Classes and Apex Triggers

By default, changes to Apex code that has Apex jobs pending or in progress can’t be deployed. To deploy these changes, take one of these steps.

- Cancel Apex jobs before deploying changes to Apex code. Reschedule the jobs after the deployment.
- Enable deployments with Apex jobs in the Salesforce user interface in the Deployment Settings page.

If a record is created in an Apex test, the test record isn’t marked as viewed. Therefore, Apex tests with queries that filter by `LastViewedDate` fail during deployment and can cause code coverage failures. To mark a record as viewed in an Apex test, first use the `[FOR VIEW](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_for_view_for_reference.htm)` clause, and then filter by `LastViewedDate`.

This example Apex test uses the `FOR VIEW` clause before filtering by `LastViewedDate`.

```java
@isTest
public class AccountViewTest {

    @testSetup
    static void myTestSetup() {
        Account a = new Account();
        a.Name = 'Test Account';
        insert a;
    }

    @isTest
    static void testMethod1() {
        List<Account> aForView = [Select Id, Name from Account LIMIT 1 FOR VIEW];
        List<Account> a = [Select Id, Name from Account where LastViewedDate = TODAY LIMIT 1];
        System.assertEquals(1, a.size());
    }

}
```

### Custom Fields

- To change the data type of a custom field, you can use change sets. But the deployment is sometimes delayed as many records are updated. Consider changing the target through the user interface instead.

### Custom Objects

- You can encounter an error if you’re deploying a change set with a custom object that has a parent-child relationship without the master/detail field in the same change set. To resolve this error, include the master/detail custom field in the change set, even if you haven’t changed the overall default.
- Simultaneously inserting a custom object, updating the sharingModel field for an object, and adding a new owner-based sharing rule isn’t supported. Instead, three separate deployments are required. First deploy the custom object, then deploy the updated sharingModel for the object, and then deploy the new owner-based sharing rule. You can update the sharingModel field and add a criteria-based or guest user sharing rule in one deployment.

### Flows

- If you plan to deploy a flow with change sets, consider limitations in migration support. Make sure that your flows reference only fields and components that are available in change sets.
- You can include only one version of a flow in a change set.
- If the flow has no active version when you upload the outbound change set, the latest inactive version is used.
- When you view the dependent components for the change set, the Component Dependencies page lists the dependencies for <i>all</i> versions of the flow. Add all interdependent components for the relevant flow version to the outbound change set.
- An active flow in a change set is deployed to its destination as inactive. Activate the flow manually after deployment.
- Deploying or redeploying a flow with change sets creates a version of the flow in the destination.
- In production orgs, you can enable the setting to deploy a new active version of a process or flow via change sets or Metadata API. The setting doesn't appear in non-production orgs (such as scratch, sandbox, and developer orgs), because you can always deploy a new active version.

### Permissions

See [Permission Sets and Profile Settings in Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_perm_sets_profiles.htm&release=264.0.0&type=5 "Developers can use permission sets or profile settings to specify permissions and other access settings in a change set. When deciding whether to use permission sets, profile settings, or a combination of both, consider the similarities and differences.")

### Page Layout

A deployment containing a profile and record type, but not the assigned page layout for that record type, removes the existing layout assignment from the profile for that record type. Always include all page layouts for all required record types in the change set.

### Picklist Values

Values for a picklist field in a target that aren’t included in the change set are set to inactive.

For example, if the target’s picklist includes an active value of `1`, and the change set’s picklist doesn’t include `1` as a value, `1` changes from active to inactive in the target.

### Sharing

Simultaneously updating the sharingModel field for an object and adding a new owner-based sharing rule isn’t supported. You can add an owner-based sharing rule when the overall default is public, and then update the sharingModel, which results in a single sharing recalculation. You can deploy a criteria-based or guest user sharing rule and changes to the sharingModel field together using change set components.

## Metadata API

The behaviors listed here apply if you’re using Salesforce Extensions for Visual Studio Code.

### Apex Classes and Apex Triggers

By default, changes to Apex code that has Apex jobs pending or in progress can’t be deployed. To deploy these changes, take one of these steps.

- Cancel Apex jobs before deploying changes to Apex code. Reschedule the jobs after the deployment.
- Enable deployments with Apex jobs in the Salesforce user interface in the Deployment Settings page.

If a record is created in an Apex test, the test record isn’t marked as viewed. Therefore, Apex tests with queries that filter by `LastViewedDate` fail during deployment and can cause code coverage failures. To mark a record as viewed in an Apex test, first use the `[FOR VIEW](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_for_view_for_reference.htm)` clause, and then filter by `LastViewedDate`.

This example Apex test uses the `FOR VIEW` clause before filtering by `LastViewedDate`.

```java
@isTest
public class AccountViewTest {

    @testSetup
    static void myTestSetup() {
        Account a = new Account();
        a.Name = 'Test Account';
        insert a;
    }

    @isTest
    static void testMethod1() {
        List<Account> aForView = [Select Id, Name from Account LIMIT 1 FOR VIEW];
        List<Account> a = [Select Id, Name from Account where LastViewedDate = TODAY LIMIT 1];
        System.assertEquals(1, a.size());
    }

}
```

### Approval Processes

- To use approval processes on Salesforce Knowledge articles with the Metadata API, the article type must be deployed. For article version (\_kav) in approval processes, the supported action types are: Knowledge Action, Email Alert, Field Update, and Outbound Message.
- If the approval process references any post templates that contain custom fields, resave those post templates in the originating organization before adding them to the change set. From Setup, in the Quick Find box, enter Post Templates, and then select **Post Templates**. For each post template, click **Edit** and then **Save**.
- The metadata doesn’t include the order of active approval processes. It can be necessary to reorder the approval processes in the destination after deployment.
- If you change the Unique Name of an approval process that previously was included in a change set and deployed in another organization, and you resend the approval process via a change set, a new approval process is created upon deployment in the other organization. The previously deployed approval process isn’t modified.

### Authentication Providers

Beginning in November 2022, if a change set includes an authentication provider with a consumer secret defined, the consumer secret is changed to a placeholder value. You must insert the consumer secret manually during change set deployment.

### Custom Fields

Starting in API version 30.0, when deploying a new custom field, the default values for the editable and readable fields in profile field permissions are false. To override the default values, include field permissions for the new field in your profiles.

### Custom Objects

Simultaneously inserting a custom object, updating the sharingModel field for an object, and adding a new owner-based sharing rule isn’t supported. Instead, three separate deployments are required. First deploy the custom object, then deploy the updated sharingModel for the object, and then deploy the new owner-based sharing rule. You can update the sharingModel field and add a criteria-based or guest user sharing rule in one deployment.

### Connected App

- You can’t set the consumerKey in Metadata API. It’s included in a retrieve operation for informational purposes. If you try to move the connected app to another org, you must remove the consumerKey from the .zip file before the deployment to an org. A new key is generated in the destination.
- Mobile settings of connected apps aren’t supported in change sets and must be manually migrated.

### Groups

Members of the public group aren’t migrated when you deploy the group type.

### Master-Detail Relationships

A Metadata API deployment that includes Master-Detail relationships deletes all detail records in the Recycle Bin in these cases.

- For a deployment with a new Master-Detail field, soft delete (send to the Recycle Bin) all detail records before proceeding to deploy the Master-Detail field, or the deployment fails. During the deployment, detail records are permanently deleted from the Recycle Bin and can’t be recovered.
- For a deployment that converts a Lookup field relationship to a Master-Detail relationship, detail records must reference a master record or be soft-deleted (sent to the Recycle Bin) for the deployment to succeed. But a successful deployment permanently deletes any detail records in the Recycle Bin.

### Page Layout

A deployment containing page layout assignments replaces all existing page layout assignments in the destination org with the assignments specified in the .zip file. Existing page layouts in the org disappear if they’re not included in the .zip file. Always include all page layouts for all required record types in the .zip file.

### Picklist Values

Values for a picklist field in a target org that aren’t included in the metadata are set to inactive.

For example, if the target org has a picklist that includes an active value of `1`, and the metadata doesn’t include a picklist value of `1`, `1` changes from active to inactive in the target org.

### Profiles

- If a package includes a profile with a name that doesn’t exist in the target, a new profile is created with that name. If the deployed profile doesn’t specify any permissions or settings, the resulting profile consists of all the permissions and settings in the Standard Profile.
- Custom fields on the ContentVersion object are available to all profile users. When you export profile metadata, [all custom fields are exposed.](https://help.salesforce.com/articleView?id=000353993&type=1&mode=1&language=en_US)
- If you deploy a new custom profile tied to a license that entitles the View All Data user permission, disabled Read and View All Records object permissions are ignored. To make sure these object permission settings are deployed, you must manually set the `viewAllData` permission to false in the profile’s metadata.

### Sharing

- Using API version 29.0, you can’t change the sharingModel of an object using Metadata API. Manually change the target through the user interface.
- Starting with API version 30.0, you can change the sharingModel of an object for internal users using Metadata API and the user interface.
- Simultaneously updating the sharingModel field for an object and adding a new owner-based sharing rule isn’t supported in Metadata API. You can add an owner-based sharing rule when the overall default is public, and then update the sharingModel, which would result in a single sharing recalculation. You can deploy a criteria-based or guest user sharing rule and changes to the sharingModel field together using the Metadata API.
- You can encounter issues when trying to update the sharingModel field for multiple objects simultaneously. If you get an error, separate these changes into separate deployments.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)
    
    Note
    
    - Only certain fields are editable in a sharing rule after creation. For example, you can’t edit the SharedFrom field in owner-based sharing rules or SharedTo field in any sharing rule type. If you must edit one of these fields, delete the existing rule and create a new one with the updated values, either in Setup or by deploying a new rule with a different name.
    - Metadata API deployments upsert sharing rules. If a sharing rule with the same API name exists in the target org, deployment updates that rule instead of creating a new one. As a best practice, before deploying changes, retrieve the current sharing rule metadata from the target org and reconcile any changes. Don’t include rules in the deployment if they don’t need changes.
    - The group types that a sharing rule can reference vary by org configuration and enabled features. For example, enabling Digital Experiences can add role-based group types and enabling Territory Management can add territory-based sharing targets.
    - Before you deploy sharing rules between environments, verify that the same features are enabled in both source and target orgs so that group -type availability stays aligned.

### Workflow

Test mode for flow triggers isn’t supported in the Metadata API. If you want a flow trigger to run the latest flow version when an administrator causes the workflow rule to fire, enable test mode via the user interface after deployment.