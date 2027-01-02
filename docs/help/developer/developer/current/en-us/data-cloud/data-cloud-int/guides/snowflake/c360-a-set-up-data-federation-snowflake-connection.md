---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dea2e6a6e1fc714cb72ff3eb92e9b51999203ccebfc0cfe42444537b08b4a779
title: Set Up a Snowflake Data Federation Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/snowflake/c360-a-set-up-data-federation-snowflake-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-data-federation-snowflake-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee6a11ede6d29978946d0ab7c99e49e7b9f2dd48271895a7caf9650bdc6089ff
products:
  - Data 360
---
# Set Up a Snowflake Data Federation Connection

Set up a connection between Snowflake and Data 360 to access the data. To set up a Snowflake data federation connection for Data 360, see [Private Connect for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_private_connect_data_cloud.htm&type=5).

| User Permissions Needed                                         |                                                             |
| --------------------------------------------------------------- | ----------------------------------------------------------- |
| To create a Snowflake Data Federation connection in Data Cloud. | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Review [Data 360 IP Allowlist](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) and update your allowlists. See [Add an IP Networking Policy](https://help.salesforce.com/s/articleView?id=data.c360_a_add_ip_networking_policy.htm&type=5).
- Get the Snowflake credentials and private key from your Snowflake admin. See [Key-pair authentication and rotation](https://docs.snowflake.com/en/user-guide/key-pair-auth).
- For large or long-running extractions, use one or more of these options:
  - Turn on **Leverage Snowflake Data Unload** in the connection settings.
  - Use incremental refresh if the source table has a reliable last-modified column.
  - Split very large objects across several data streams, for example by date or key range.

**note:** You can’t use an existing connection and change it to use Private Connect. This isn’t supported.

1.  In Data Cloud, go to **Data Cloud Setup**.

2.  Under External Integrations, select **Snowflake**.

3.  Click **New**.

4.  Enter a connection name and connection API name.

5.  To use private key-based authentication, get the Snowflake credentials and private key from Snowflake admin. See [Key-pair authentication and rotation](https://docs.snowflake.com/en/user-guide/key-pair-auth).

    To use an encrypted private key, enter the key passphrase in the optional passphrase field. When you enter the key, don’t include BEGIN PRIVATE KEY at the start of the key and END PRIVATE KEY at the end. For details on creating Integration User in Snowflake and assigning them your public key, see [Zero Copy Data Federation with Snowflake](https://developer.salesforce.com/blogs/2024/08/zero-copy-data-federation-with-snowflake-and-salesforce-data-cloud).

    If you're using private key-based authentication, skip the next step and continue setting up your connection.

6.  To use identity provider-based authentication, toggle the **Use Salesforce IdP Auth** button and copy the generated external ID. You must keep the connector window open until you finish configuring the authentication.
    - In your Snowflake worksheet, open the SQL Editor.
      - Create a dedicated role for Data Cloud using this command.

        ```
        CREATE ROLE IF NOT EXISTS <DATACLOUD_SF_ROLE>;

        ```

      - Grant access to the appropriate warehouse, database, and schema.

        ```
        GRANT USAGE ON WAREHOUSE <MY_WH> TO ROLE <DATACLOUD_SF_ROLE>;

        GRANT USAGE ON DATABASE <DATABASE_ID> TO ROLE <DATACLOUD_SF_ROLE>;

        GRANT USAGE ON SCHEMA <SCHEMA_ID> TO ROLE <DATACLOUD_SF_ROLE>;

        ```

      - Add object-level privileges if required.

        ```
        GRANT <PRIVILEGE> ON ALL TABLES IN SCHEMA <SCHEMA_ID> TO ROLE <DATACLOUD_SF_ROLE>;

        GRANT <PRIVILEGE> ON FUTURE TABLES IN SCHEMA <SCHEMA_ID> TO ROLE <DATACLOUD_SF_ROLE>;

        ```

      - Create a service user of type WORKLOAD_IDENTITY (OIDC) using this SQL code sample.

        **note:** Don't convert a human user to a service user. Create a new Snowflake service user specifically for Data 360.

        ```
        CREATE OR REPLACE USER <SF_OIDC_USER>
        TYPE = SERVICE
        WORKLOAD_IDENTITY = (
            TYPE = OIDC
            ISSUER = 'https://yourcompany.my.salesforce.com/services/connectors'
            SUBJECT = '<EXTERNAL_ID>'
            OIDC_AUDIENCE_LIST = (
                'https://yourcompany.my.salesforce.com'
            )
        )
        DEFAULT_ROLE = <ROLE_NAME>;

        ```

        - In the ISSUER field, enter your org’s My Domain URL followed by `/services/connectors`. For example, `https://yourcompany.my.salesforce.com/services/connectors`. See [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&type=5).
        - For the SUBJECT field, enter the external ID copied from the Data Cloud new connection dialog box.

          The external ID is unique to each new connection. If you close the Data Cloud connection dialog box, a new external ID is generated. Keep the dialog box open until you've completed the Snowflake script and are ready to complete the connection.

        - For the OIDC_AUDIENCE_LIST field, enter your org’s My Domain URL. For example, `https://yourcompany.my.salesforce.com`.

      - Attach the role to the service user that you created.

        ```
        GRANT ROLE <DATACLOUD_SF_ROLE> TO USER <SF_OIDC_USER>;

        ```

7.  If **Leverage Snowflake Data Unload** is enabled, grant the role permission to create stages in the schema. This grant is required regardless of whether you use key-pair or Salesforce IdP authentication.

    In your Snowflake worksheet, ensure the role is created (see `CREATE ROLE` in step 6). Then, open the SQL Editor and enter:

    ```
    GRANT CREATE STAGE ON SCHEMA <SCHEMA_ID> TO ROLE <DATACLOUD_SF_ROLE>;

    ```

    The unload function creates a temporary internal stage in the source object’s schema to store Parquet files; Snowflake drops the stage automatically when the session ends. A role with USAGE and SELECT only isn’t sufficient when the unload function is enabled.

8.  In **Data Cloud Setup**, copy the OIDC username from the query and paste it in the **Username** field. This step only applies to identity provider-based authentication.

9.  In the **Account URL** field, enter your Snowflake account URL.

10. Click **Next**.

11. Select a warehouse, and click **Save**.

## When to Use Snowflake Data Unload

The unload function changes how Accelerated data streams extract data from Snowflake. When enabled, each Accelerated refresh runs a `COPY INTO` command that writes the query results to a temporary internal stage as Parquet files, then downloads those files. When disabled, the refresh reads the query result set in chunks.

Enable the unload function for:

- Large tables
- Full refreshes
- Any refresh whose extraction is likely to approach 6 hours

Without the unload function enabled, extractions that exceed 6 hours fail because Snowflake's result-download links expire 6 hours after the query runs.

The unload function is a connection-level setting with these scope considerations:

- It applies to every data stream that uses the connection.
- It applies to Accelerated (cached) data streams only, not to Direct Access or live federated queries.
- Changes take effect on the next refresh after you save the connection. A refresh that's already running continues with its current extraction path.

For connections created in the UI, **Leverage Snowflake Data Unload** is selected by default. Connections created before this feature was available, or created through the API, may have it turned off. To verify or change the setting, go to **Snowflake** in **Data Cloud Setup**, open the connection, and verify that **Leverage Snowflake Data Unload** is selected.

## Troubleshoot Snowflake Data Federation Connections

- `Max retry reached for the download of chunk#N (Total chunks: M) ... HTTP status=403`

  The result-download link expired before the extraction completed. Turn on the unload function, or reduce the data volume per refresh by switching to incremental refresh or splitting the data stream.

- `Insufficient privileges to operate on stage 'TEMP_SF_...'` or `Stage '...' does not exist or not authorized`

  The role doesn't have permission to create a temporary stage in the schema. Grant `CREATE STAGE ON SCHEMA` to the role.

  In your Snowflake worksheet, open the SQL Editor and enter:

  ```
  GRANT CREATE STAGE ON SCHEMA <SCHEMA_ID> TO ROLE <DATACLOUD_SF_ROLE>;

  ```

## See Also

- [_Salesforce Help_: Add a Private Network Route for Snowflake](https://help.salesforce.com/s/articleView?id=data.c360_a_add_network_route_snowflake.htm&type=5)
- [_Salesforce Developers Blog_: Zero Copy Data Federation with Snowflake and Salesforce Data Cloud](https://developer.salesforce.com/blogs/2024/08/zero-copy-data-federation-with-snowflake-and-salesforce-data-cloud)
