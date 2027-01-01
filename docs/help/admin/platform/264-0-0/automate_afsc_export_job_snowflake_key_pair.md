---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67aa4fc519c32de15e2f13fd7f8dc3c273bdc3f46ccb22260dd84228cce2c57b
title: Set Up an Export Job to Snowflake with Key Pair Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_export_job_snowflake_key_pair.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_snowflake_key_pair.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b07abbf4b78063fa00c49f1f6a3697ca8a507a3adf35bba9c5b43003e91e3fa7
description: Connect Regrello to Snowflake with an RSA key pair to export workflow data into a table on a recurring schedule.
products:
  - Cross Cloud
release: "264"
---
# Set Up an Export Job to Snowflake with Key Pair Authentication

Connect Regrello to Snowflake with an RSA key pair to export workflow data into a table on a recurring schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d12809e38">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e38 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d12809e71">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e71 ">To create and manage export jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e71 ">Admin role</td>

          </tr>
        </tbody>
      </table>

You need a Snowflake account, warehouse, administrator who can create database objects, OpenSSL, and the Admin role in your Regrello workspace.

This is a three-step process. Generate an RSA key pair, prepare Snowflake, and create the export job.

1. Generate an RSA key pair.
2. In Snowflake, prepare a database, schemas, role, and service user that holds the public key.
3. Create an export job in Regrello.

For general export-job behavior, see [Export Workflow Data with Export Jobs in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_jobs.htm&release=264.0.0&type=5 "Send your Regrello workflow data to an external analytics destination on a recurring schedule, so you can report on it alongside the rest of your business data.").

## 1\. Generate an RSA Key Pair

1. Generate a private key and matching public key.
    
    ```
    openssl genrsa 2048 | openssl pkcs8 -topk8 -inform PEM -out rsa_key.p8 -nocrypt
    openssl rsa -in rsa_key.p8 -pubout -out rsa_key.pub
    ```
2. Copy the public-key body as one line, without the BEGIN and END lines.
    
    ```
    grep -v '^-----' rsa_key.pub | tr -d '\n'
    ```

Treat the private key like a password. If it is exposed, generate a replacement key pair and rotate the job secret.

## 2\. Prepare Snowflake

1. In Snowsight, create a database, destination schema, staging schema, export role, and service user. Grant the export role USAGE on the warehouse and database, and USAGE, CREATE TABLE, and CREATE STAGE on both schemas.
2. Set the service user's `RSA_PUBLIC_KEY` to the public-key body from Step 1 and grant the export role to the user.
3. Find the account identifier. Use the returned `ORGNAME-ACCOUNTNAME` value, not a `.snowflakecomputing.com` URL.
    
    ```
    SELECT CURRENT_ORGANIZATION_NAME() || '-' || CURRENT_ACCOUNT_NAME();
    ```

Use unquoted database and schema names. Create separate destination and staging schemas for each job. Don't create export tables; Regrello creates them through the export role.

## 3\. Create the Export Job in Regrello

Have the account, user, role, warehouse, database, destination and staging schemas, private key, and optional key passphrase ready.

1. In the navigation sidebar, click **Admin**.
2. Click **Export Jobs** and then **Add export job**.
3. For **Destination**, select **Snowflake**. For **Authentication**, select **Key Pair**.
4. Enter a unique job name, and click **Continue**.
5. Fill in the connection fields.
    
     
    | Field | Value |
    | --- | --- |
    | Account | The Snowflake account identifier. |
    | User, Role, Warehouse, and Database | The objects created in Step 2. |
    | Destination Schema and Staging Schema | The schemas created in Step 2. |
    | Private Key and Key Passphrase | The PEM private key and its passphrase, if encrypted. |
    | Delivery type | Select Flattened or Aggregated. |
    
    Schema names can contain letters, digits, underscores, and dollar signs and can't start with a digit. Secrets are stored encrypted and aren't shown again.
6. Click **Test and continue**, review the summary, and click **Create export job**.

## What Happens After the Job Is Created

Exports run hourly. Each run loads changed workflows into a staging table and replaces matching destination rows in one transaction. The first successful run backfills workflow data.