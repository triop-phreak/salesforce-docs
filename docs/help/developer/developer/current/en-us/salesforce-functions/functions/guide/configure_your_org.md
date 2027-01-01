---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0239ce0c7219f44f96452ce8e49e46aa7eb40d83c396893ed1b083a96910d353
title: Configure Your Salesforce Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforce-functions/functions/guide/configure_your_org.md
canonical_url: https://developer.salesforce.com/docs/platform/functions/guide/configure_your_org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c238ee9b8cea4377fb9df6927212e305213d77d21a97e21b66b1b8b91fb153de
products:
  - Salesforce Platform
---
# Configure Your Salesforce Org

Configure a Salesforce org to develop and invoke Salesforce Functions. Develop your functions in scratch orgs with Dev Hub or in sandbox orgs.

## Enable Dev Hub

A Developer Hub (Dev Hub) org lets you create and manage scratch orgs. A scratch org is a source-driven and disposable deployment of Salesforce code and metadata, made for developers and automation. Enable [Dev Hub](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_setup_enable_devhub.htm) in a production or Developer Edition org.

**note:** Only enable Dev Hub if you want to use scratch orgs. Skip this step if you're using sandbox orgs for development.

## Enable Functions

**important:** We occasionally perform space refreshes as part of our standard [scheduled maintenance](https://developer.salesforce.com/docs/platform/functions/guide/scheduled-maintenance/scheduled-maintenance.md). If your space is empty with no compute environments or deployed functions, you must re-enable your space when the maintenance is complete.

Enable Salesforce Functions to create an authenticated connection for requests between your org and your functions.

After you enable Salesforce Functions, your sandbox org or any of the scratch orgs created from the enabled Dev Hub has Salesforce Functions enabled and authenticated.

**important:** Sandbox orgs that you created from your Dev Hub org before you enabled Salesforce Functions aren't automatically enabled. Enable Salesforce Functions for each of those sandbox orgs.

You can also create compute environments connected to your Dev Hub org, deploy your functions to these compute environments, and invoke them from the org.

1. In your org, from Setup, enter **Functions** in the Quick Find box and select **Functions**.

   **Enable Test Space** is already enabled in your Salesforce Functions-enabled org.

   ![Green checkmark showing that Functions is connected.](https://developer.salesforce.com/docs/media/functions_org_setup.png)

   **note:** - This page is available only in orgs that have Lightning Experience enabled.
   - If you can’t find the Functions page, contact your Salesforce Administrator and make sure your org has a Salesforce Functions license.

2. Toggle **Enable Production Space**, to connect Salesforce Functions to production orgs. You can’t undo this action.

## Permission Sets for Functions Developers

Verify that developers working with Salesforce Functions have appropriate Salesforce permissions.

We recommend creating and assigning these permission sets.


| Permission Set Name  | Lets the user... | Required System Permissions |
| --------------------  | ----------- | --------------------------------- |
| FunctionsAccess      | <ul><li>Use Functions services and functionality.</li><li>Access any functionality that relies on the Heroku platform including login through CLI.</li><li>Deploy functions to scratch and sandbox orgs.</li></ul> | <ul><li>Compute Access</li></ul>                                                          |
| FunctionsProdAccess  | <ul><li>Perform any actions that require access to a production space.</li><li>Deploy Functions-related metadata in your Salesforce Org.</li></ul>                                                                 | <ul><li>Compute Production Access</li><li>Customize Application</li></ul>                 |
| FunctionsAdminAccess | <ul><li>Manually deploy functions to your production space.</li><li>Manage Permission Sets.</li></ul>                                                                                                              | <ul><li> Compute Production Access</li><li> Manage Custom Permissions</li><li>Manage Session Permission Set Activations</li><li>Assign Permission Sets</li><li>Manage Profiles and Permission Sets</li></ul> |
| SalesforceDXAccess   | <ul><li>Create and manage scratch orgs.</li><li> Add new Apex classes for functions.</li></ul>                                                                                                                     | <ul><li>API Enabled</li><li>Author Apex</li><li>Manage Dev Sandboxes (Developer or Developer Pro only) or Manage Sandboxes (all sandbox types)</li></ul>                     |

See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5) and [Assign Permission Sets to a Single User](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5) in Salesforce Help.
