---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 354848296f6d94403326266c684ab4d0276108c609a062b0800fa25839e62946
title: Accept Invitation for Clean Room Identity Boost
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_configure_snowflake_trust_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_configure_snowflake_trust_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 311a4e8c15a9cf32f62c01ec4dc0fd6e46b8aa8f2654ab8b97df96f0f017a704
description: For each collaboration invitation for Identity Boost, complete the required Snowflake setup, and then accept the invitation in Data 360. Test the Snowflake connection when you accept the invitation.
products:
  - Data 360
release: "264"
---
# Accept Invitation for Clean Room Identity Boost

For each collaboration invitation for Identity Boost, complete the required Snowflake setup, and then accept the invitation in Data 360. Test the Snowflake connection when you accept the invitation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d37023e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37023e61 ">To accept a collaboration invitation in <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37023e61 ">System Admin or Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

## Before You Begin

Complete the required planning tasks and collect the collaboration values for the Snowflake setup.

1. Complete [Plan Snowflake for Identity Boost](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_plan_snowflake_for_identity_boost.htm&release=264.0.0&type=5 "Before accepting identity boost collaboration invitations, decide how to isolate customer data in your Snowflake account and which region to use. These decisions affect the architecture of every collaboration that you accept, so make them before you receive your first invitation.").
2. Open the pending collaboration invitation in Data 360. In the **Accept Clean Room Collaboration Invitation** setup flow, copy the **External ID** and **Consumer Salesforce Domain URL** values.
    
    - **External ID**: A unique identifier that Data 360 generates for the collaboration.
    - **Consumer Salesforce Domain URL**: The Salesforce domain for the consumer's org.

## Set Up the Snowflake Account to Receive Consumer Data

Configure the enrollment ID for the Snowflake account that receives consumer data.

Use the same Snowflake account or different accounts to receive consumer data and store clean room results.

### Configure the Enrollment ID

The enrollment ID is the identifier that Snowflake uses to authorize the zero copy connection between your Snowflake account and the consumer Salesforce org.

Configure the enrollment ID for the account that receives consumer data.

1. [Set up the zero copy Connector for Snowflake by using the enrollment ID](https://docs.snowflake.com/en/user-guide/data-integration/zero-copy/salesforce/setup).
2. Copy the enrollment ID. Enter the enrollment ID when you accept the invitation in Data 360.

## Set Up Your Snowflake Account to Store Clean Room Results

Set up the account from which Salesforce reads the clean room results.

Use the same account that you used to receive consumer data, or use a different one. Complete the following tasks in the SQL Editor of a Snowflake worksheet.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note These code examples are for guidance only. Test and validate all code in a sandbox before using them in production.

### Create a Database and Schema for the Collaboration

Create a database and schema for each collaboration to keep consumer data isolated.

1. Create a dedicated database and schema for the consumer. This separation keeps each collaboration's data isolated.
    
    ```sql
    CREATE DATABASE CUSTOMER_DB;
    CREATE SCHEMA CUSTOMER_DB.ENRICHED_OUTPUT;
    ```
2. Note the database and schema names. You enter them when you accept the invitation in Data 360.

### Create Output Tables

Create the tables where your enrichment job writes results.

1. Define each column name in double quotes to preserve its case. Otherwise, Snowflake converts the column name to uppercase, which causes errors when Data 360 reads the tables.
2. Define a primary key on every output table. Data 360 reads primary-key metadata when it discovers the tables, and the collaboration becomes active only if every output table has a primary key.
3. For email and phone tables, use the contact-point value column as the primary key. Don't use the party ID because it can repeat across records.
    
    ```sql
    -- 1. Bridge table: links consumer Individual IDs to your internal IDs
    CREATE OR REPLACE TABLE CUSTOMER_DB.ENRICHED_OUTPUT.PartnerIndBridgeTable (
      "SourceId"            VARCHAR(255),
      "PartnerIndividualId" VARCHAR(255)
    );
    
    -- 2. Individual table: enriched name and identity attributes
    CREATE OR REPLACE TABLE CUSTOMER_DB.ENRICHED_OUTPUT.PartnerBoostedIndividualTable (
      "IndividualId"        VARCHAR(255),
      "ssot__FirstName__c"  VARCHAR(255),
      "ssot__LastName__c"   VARCHAR(255),
      "EnrichmentTimestamp" TIMESTAMP_NTZ
    );
    
    -- 3. Email table: enriched email addresses
    CREATE OR REPLACE TABLE CUSTOMER_DB.ENRICHED_OUTPUT.PartnerBoostedEmailTable (
      "PartyId"             VARCHAR(255),
      "EnrichedEmail"       VARCHAR(255),
      "EnrichmentTimestamp" TIMESTAMP_NTZ
    );
    
    -- 4. Phone table: enriched phone numbers
    CREATE OR REPLACE TABLE CUSTOMER_DB.ENRICHED_OUTPUT.PartnerBoostedPhoneTable (
      "PartyId"             VARCHAR(255),
      "EnrichedPhone"       VARCHAR(50),
      "EnrichmentTimestamp" TIMESTAMP_NTZ
    );
    ```
    
    The table names are examples. Use the names declared in the additional metadata JSON that you provide when you accept the invitation. Data 360 uses the `objectApiName` values in that JSON to locate the tables in your Snowflake schema.

### Configure Your Enrichment Job

Configure the job to use the consumer's schema after you accept the invitation.

1. Configure the job to read the Snowflake data share that Data 360 creates after you accept the invitation, resolve identities against your identity graph, and write enriched results to the database and schema you created.
2. Don't run the job until you accept the invitation. The consumer's data isn't available in Snowflake before acceptance.

If one Snowflake account supports multiple consumers, restrict the job's execution role to the database and schema for this consumer. Regularly audit role grants to confirm that the job can't access another consumer's data.

### Create a Data 360 Service User

Create a Snowflake role and an OpenID Connect service user for Data 360.

1. Create a dedicated role for Data 360.
    
    ```sql
    CREATE ROLE IF NOT EXISTS DATACLOUD_SF_ROLE;
    ```
2. Grant the role access to the warehouse, database, and schema for this collaboration.
    
    ```sql
    GRANT USAGE ON WAREHOUSE MY_WH TO ROLE DATACLOUD_SF_ROLE;
    GRANT USAGE ON DATABASE CUSTOMER_DB TO ROLE DATACLOUD_SF_ROLE;
    GRANT USAGE ON SCHEMA CUSTOMER_DB.ENRICHED_OUTPUT TO ROLE DATACLOUD_SF_ROLE;
    ```
3. Grant the role permission to read existing and future output tables.
    
    ```sql
    GRANT SELECT ON ALL TABLES IN SCHEMA CUSTOMER_DB.ENRICHED_OUTPUT TO ROLE DATACLOUD_SF_ROLE;
    GRANT SELECT ON FUTURE TABLES IN SCHEMA CUSTOMER_DB.ENRICHED_OUTPUT TO ROLE DATACLOUD_SF_ROLE;
    ```
4. Create a service user with OpenID Connect (OIDC) trust. The service user has no password. It trusts login tokens from the consumer Salesforce org, so only Data 360, authenticated as that org, can log in as this user.
    
    Use the **External ID** and **Consumer Salesforce Domain URL** values that you noted earlier.
    
    ```sql
    CREATE OR REPLACE USER sf_oidc_user
      WORKLOAD_IDENTITY =
      (
        TYPE = OIDC
        ISSUER = 'https://yourcompany.my.salesforce.com/services/connectors'
        SUBJECT = 'your-external-id'
        OIDC_AUDIENCE_LIST = ('https://yourcompany.my.salesforce.com')
      )
      TYPE = SERVICE
      DEFAULT_ROLE = DATACLOUD_SF_ROLE;
    ```
    
    - For `ISSUER`, enter the Consumer Salesforce Domain URL followed by `/services/connectors`.
    - For `SUBJECT`, enter the External ID. This value limits trust to this collaboration.
    - For `OIDC_AUDIENCE_LIST`, enter the Consumer Salesforce Domain URL without a path suffix.
5. Assign the dedicated role to the service user.
    
    ```sql
    GRANT ROLE DATACLOUD_SF_ROLE TO USER sf_oidc_user;
    ```
6. Note the service user, data warehouse, database, and schema names. You enter them when you accept the invitation.

## Accept the Collaboration Invitation

In Data 360, enter the required details to accept the collaboration invitation.

1. In the **Accept Clean Room Collaboration Invitation** setup flow, select a data space and create or select a mapped template.
2. In the **Snowflake Trust Relationship** section, verify that the read-only **External ID** and **Consumer Salesforce Domain URL** values match the `SUBJECT` and `ISSUER` values that you used to create the Snowflake service user.

## Configure the Snowflake Account to Receive Consumer Data

Enter the Snowflake account and enrollment ID that receive the consumer's data.

1. In the **Receive Consumer Data in Snowflake** section, enter the **Snowflake Account URL** for the Snowflake account that receives the consumer's data.
2. Enter the **Enrollment ID** from the invitation setup data.

## Configure the Snowflake Account to Store Clean Room Results

Specify the Snowflake account from which Salesforce reads enriched results.

1. In the **Snowflake Account for Results** section, choose whether Salesforce reads enriched results from the same Snowflake account that receives consumer data.
2. To use the same account, select **Use the same account that received consumer data**.
3. To use another Snowflake account, select **Use a different account to store clean room results**, and enter the **Snowflake Account URL for Results**.
4. Enter the **Service User**, **Data Warehouse Name**, **Database Name**, and **Schema Name** values that you configured for the collaboration.

## Test and Accept the Invitation

Test the Snowflake connection and accept the collaboration invitation.

1. Click **Test Connection**.
2. If the test fails, verify that the `SUBJECT` and `ISSUER` values in the Snowflake service user exactly match the **External ID** and **Consumer Salesforce Domain URL** values in Data 360. Also verify that the Snowflake account is in a region that’s compatible with the consumer's Data 360 region.
3. Click **Next**, and accept the invitation.