---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b90024e5287a6edff83919a0f5f5c3df51f2536221d5b7e1fea870930f1cdfe
title: Set Up an Export Job to Snowflake with Okta OAuth Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_export_job_snowflake_okta_oauth.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_snowflake_okta_oauth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 333bbd0a1c3ee0e529e648210e017de286fa0516b9b78cc8331133611f659c2d
description: Connect Regrello to Snowflake with Okta OAuth to export workflow data into a table on a recurring schedule.
products:
  - Cross Cloud
release: "264"
---
# Set Up an Export Job to Snowflake with Okta OAuth Authentication

Connect Regrello to Snowflake with Okta OAuth to export workflow data into a table on a recurring schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d8743e38">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d8743e38 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d8743e71">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8743e71 ">To create and manage export jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8743e71 ">Admin role</td>

          </tr>
        </tbody>
      </table>

You need an Okta administrator, a custom Okta authorization server, a Snowflake account and administrator, a warehouse, and the Admin role in your Regrello workspace.

This is a four-step process. Configure Okta, prepare Snowflake, trust Okta tokens, and create the export job.

1. Configure an Okta API Services app and authorization server.
2. Prepare Snowflake objects and a service user.
3. Create a Snowflake External OAuth security integration.
4. Create an export job in Regrello.

For general export-job behavior, see [Export Workflow Data with Export Jobs in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_jobs.htm&release=264.0.0&type=5 "Send your Regrello workflow data to an external analytics destination on a recurring schedule, so you can report on it alongside the rest of your business data.").

## 1\. Configure Okta

1. In the Okta Admin Console, create an API Services app. Copy its client ID and client secret.
2. Disable DPoP for the app.
    
    Regrello requests standard bearer tokens without DPoP proof.
3. In **Security** > **API** > **Authorization Servers**, select a custom authorization server. Record its issuer and audience.
4. Add the `session:role-any` scope with implicit consent. Add an access-policy rule for the app that permits Client Credentials and this scope.
5. Record the token endpoint as `<issuer>/v1/token`.

Don't use the Okta organization authorization server. Its issuer lacks the required `/oauth2/<server-id>` path.

## 2\. Prepare Snowflake

1. In Snowsight, create a database, destination schema, staging schema, export role, and service user. Grant the export role USAGE on the warehouse and database, and USAGE, CREATE TABLE, and CREATE STAGE on both schemas.
2. Set the service user's `LOGIN_NAME` to the Okta client ID, and grant the export role to the user.
    
    A client-credentials token subject is the client ID. Snowflake maps that subject to LOGIN\_NAME.
3. Find the account identifier. Use the returned `ORGNAME-ACCOUNTNAME` value.
    
    ```
    SELECT CURRENT_ORGANIZATION_NAME() || '-' || CURRENT_ACCOUNT_NAME();
    ```

Use unquoted database and schema names. Don't create export tables; Regrello creates them through the export role.

## 3\. Trust Okta Tokens in Snowflake

Create an External OAuth security integration that uses the Okta issuer, JWKS URL, and audience. Map the `sub` claim to `LOGIN_NAME` and set `EXTERNAL_OAUTH_ANY_ROLE_MODE` to `ENABLE`.

Use the dedicated export role, not an administrator role. Snowflake blocks administrator roles from External OAuth login by default.

## 4\. Create the Export Job in Regrello

Have the token endpoint, `session:role-any` scope, Okta client ID and secret, Snowflake account, warehouse, database, role, and schemas ready.

1. In the navigation sidebar, click **Admin**.
2. Click **Export Jobs** and then **Add export job**.
3. For **Destination**, select **Snowflake**. For **Authentication**, select **Okta OAuth**.
4. Enter a unique job name and click **Continue**.
5. Fill in the connection fields.
    
     
    | Field | Value |
    | --- | --- |
    | OAuth Token Endpoint | The public HTTPS endpoint from Step 1. |
    | Scope | `session:role-any`. |
    | Client ID and Client Secret | The Okta app credentials. |
    | Account, Warehouse, Database, Role, and Schemas | The Snowflake objects from Step 2. |
    | User | The service user's LOGIN\_NAME, which is the Okta client ID. |
    | Delivery type | Select Flattened or Aggregated. |
6. Click **Test and continue**, review the summary, and click **Create export job**.
    
    Regrello requests an Okta token and verifies Snowflake access to both schemas.

## What Happens After the Job Is Created

Exports run hourly. Each run requests a fresh Okta token, loads changed workflows into a staging table, and replaces matching destination rows in one transaction.