---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35d5a5c491e1120650ded91c92d209b43a384b57ef4beea2ddc49c58b97ad290
title: Prepare Your ServiceNow Structured Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/servicenow/c360-a-prepare-servicenow-structured-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-servicenow-structured-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bdc05efafb9ab6bbf95807cd9137d184ef2ec280f2f4d86b1e723e00d4eae0e
products:
  - Data 360
---
# Prepare Your ServiceNow Structured Connection (Beta)

To set up a ServiceNow connection with Data 360, you need to provide some details. Gather this information before you get started.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Step 1 - Verify User Permissions

For an authenticating user to connect to ServiceNow, they need at least Read access to these objects.

* `sys_db_object`
* `sys_glide_object`
* `sys_dictionary`

## Step 2 - Enable Required Permissions

1. In the ServiceNow Admin console, navigate to **User Menu** and select **Elevate Roles**.
2. Check the **Security_Admin** box, then click **OK**.
3. Ensure the user has **Row-level Permissions** for accessing tables as well.

## Step 3 - Gather Connection Details

Before setting up your connection, make note of these required details:

* **Connection URL:** The company domain used for accessing your ServiceNow account (for example: `https://dev47813.service-now.com/`)

## Next Step

- [Set Up a ServiceNow Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-servicenow-connection.md)
