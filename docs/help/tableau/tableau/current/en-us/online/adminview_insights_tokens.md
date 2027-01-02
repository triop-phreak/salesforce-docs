---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de04b0ae46521c8b4e58133e37a40b9d7267402adc865099617f656ca44154ab
title: Tokens Data Source
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/adminview_insights_tokens.md
canonical_url: https://help.tableau.com/current/online/en-us/adminview_insights_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7595f79d111f500d391744f5bb6cf56135b9288f3ac62e294b8f6965090efc2
description: Build custom views from the Tokens data source to monitor PAT, refresh, and OAuth token expiration.
---
[Skip to main content](#main-content)

# Tokens Data Source

Tokens contains information about active, unexpired user tokens on the site, including personal access tokens (PATs), refresh tokens, and OAuth tokens. Site administrators can monitor token usage and expiration through the data source, rotating essential tokens as needed.

The following tokens are included in the data source:

- **OAuth Database** - Manage the access tokens used for OAuth connections. The tokens are valid until a Tableau Cloud user deletes it, or the data provider revokes it. For more information, see [OAuth Connections](https://help.tableau.com/current/online/en-us/protected_auth.htm).
- **OAuth Client** - Manage refresh tokens used by connected clients, such as Tableau Desktop and Tableau Prep. For more information, see [Access Sites from Connected Clients](https://help.tableau.com/current/online/en-us/to_connected_clients.htm).
- **Personal access tokens (PATs)** - Manage long-lived authentication tokens used to sign in to Tableau Cloud, such as automated scripts and tasks that are created with the Tableau REST API. For more information, see [Personal Access Tokens](https://help.tableau.com/current/online/en-us/security_personal_access_tokens.htm).

At any time, site administrators can quickly revoke a token by unlicensing a user with the undesired token. With the caveat that new tokens have to be created when the user is relicensed. For steps on removing or revoking specific types of tokens, follow the links in the previous section.

## Create custom views

If you're a site admin or someone who has been granted access to the Admin Insights project, you can access the Admin Insights data sources directly from Tableau Cloud using Web Authoring or through Tableau Desktop to build custom views. For more information about connecting to Admin Insights data sources, see [Use Admin Insights to Create Custom Views](https://help.tableau.com/current/online/en-us/adminview_insights.htm).

### Example: When were OAuth Database tokens last updated?

Use the following steps to create a view that measures when OAuth database tokens were last update and token rotation compliance within an organization.

1. Connect to the Tokens data source.
2. From the Data pane, drag Token Type to the Filter shelf. Select the OAuth Database checkbox, and click OK.
3. Drag Database Type, Database User Name, and Last Updated to the Rows shelf.
4. On the Rows shelf, right-click Last Updated and select Exact Date from the context menu. Change the field from continuous to discrete.
5. From the menu, click Analysis > Create Calculated Field.
    
    1. Name: Days Since Last Update
    2. Calculation:
        
        ```
        ROUND(TODAY()-[Last Updated])
        ```
6. Click OK.
7. From the Data pane, drag Days Since Last Update to the Rows shelf. Change the field from continuous to discrete.

### Example: When do embedded OAuth database tokens expire?

To prevent disruptions such as view load errors and failed extract refreshes, it's important to monitor the expiration of embedded OAuth database tokens. Use the following steps to create a view that identifies tokens nearing expiration, enabling users to refresh their credentials proactively.

**Note:** Tableau doesn't store expiration times for OAuth database tokens. To obtain this information, contact your database administrator to verify expiration details for each database type.

1. Connect to the Tokens data source.
2. From the Data pane, drag Token Type to the Filter shelf. Select the OAuth Database checkbox, and click OK.
3. Drag Database Type and Owner Email to the Rows shelf.
4. From the menu, click Analysis > Create Calculated Field. In this example, we use a Snowflake database with a 90-day expiration period.
    
    1. Name: `Expires At (all tokens)`
    2. Calculation:
        
        IF \[Token Type\] = 'OAuth Database'  
        THEN  
        IF \[Database Type\] = 'snowflake'  
        THEN DATEADD('day', 90, \[Last Updated\])  
        // add conditions for other database types here //  
        ELSE NULL  
        END  
        ELSE \[Expires At\]  
        END
5. From the menu, click Analysis > Create Calculated Field.
    
    1. Name: `Days Until Expiration`
    2. Calculation:
        
        DATEDIFF('day', TODAY(), \[Expires At (all tokens)\])
6. Drag Days Until Expiration to the Rows shelf. Change the field from continuous to discrete.
7. Drag Days Until Expiration to the Filters shelf. Select All Values, setting the Maximum to 14. This filters tokens expiring in the next 14 days or those already expired. Adjust as needed.
8. Use the resulting values to contact users whose tokens are set to expire soon.

### Example: Which users own PATs on the site?

The following example displays the names and site roles of users who own PATs on the site. You can adjust the filter for other token types.

1. Connect to the Tokens and TS Users data sources.
2. Select Data > Edit Blend Relationships.
3. In the Blend Relationships dialog, set the primary data source to Tokens, and select the Custom radio button.
4. Click Add.
5. In the Add/Edit Field Mapping dialog, map Owner Email to User Email, and click OK > OK.
6. From the Data pane, drag Token Type to the Filter shelf. Select the PAT checkbox, and click OK.
7. From the Data pane, drag User Name, User Site Role, Expires At, and Last Used At At to the Rows shelf.
8. Verify that User Email is the linking field in the Data pane. If there is a broken link, click the icon next to the field name to link the two data sources.
9. On the Rows shelf, right-click Expires At and select Exact Date from the context menu. Change the field from continuous to discrete.
10. Repeat step 7 for Last Used At.

## Do more with your data

Using Tableau Prep, you can join Tokens with other Admin Insights data sources on the following fields to get more visibility into your site. If you're analyzing data from multiple Tableau Cloud sites, you must also join on "Site LUID = Site LUID".

- To see the site role of the token owner, join Tokens to TS Users on "Owner Email" = "User Email"
- To see group membership of the token owner, join Tokens to Groups on "Owner Email" = "User Email"

For more information, see [Aggregate, Join, or Union Data](https://help.tableau.com/current/prep/en-us/prep_combine.htm) in Tableau Prep Help.

## Data schema

The following table lists the fields included in the Tokens data source. Each row of data corresponds to a combination of Token ID and Owner Email.

<table class="simple-table" style="max-width: 100%;">
                    <colgroup><col style="width: 25%;">
                    <col style="width: 25%;">
                    <col style="width: 15%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Folder</th>
                            <th>Field Name</th>
                            <th>Type</th>
                            <th>Description</th>
                        </tr>
                        <tr>
                            <td rowspan="5">Database</td>
                            <td>Asset Key ID</td>
                            <td>Numeric</td>
                            <td>ID of the database entry. Applies to OAuth Database tokens.</td>
                        </tr>
                        <tr>
                            <td>Database Type</td>
                            <td>String</td>
                            <td>The type of database, for example, Salesforce, Snowflake, etc. Applies to OAuth Database tokens.</td>
                        </tr>
                        <tr>
                            <td>Database User Name</td>
                            <td>String</td>
                            <td>Name of the user connecting to the database. Applies to OAuth Database tokens.</td>
                        </tr>
                        <tr>
                            <td>Instance URL</td>
                            <td>String</td>
                            <td>The instance URL for the data provider, for example, https://login.salesforce.com. Applies to OAuth Database tokens.</td>
                        </tr>
                        <tr>
                            <td>Last Updated</td>
                            <td>Date-time</td>
                            <td>Date and time the data source credentials were last changed in UTC. Applies to OAuth Database tokens.</td>
                        </tr>
                        <tr>
                            <td rowspan="2">Devices</td>
                            <td>Device ID</td>
                            <td>String</td>
                            <td>ID of the connected client associated with the token. Applies to OAuth Client tokens.</td>
                        </tr>
                        <tr>
                            <td>Device Name</td>
                            <td>String</td>
                            <td>Name of the connected client associated with the token. Applies to OAuth Client tokens.</td>
                        </tr>
                        <tr>
                            <td rowspan="2">Site</td>
                            <td>Site LUID</td>
                            <td>String</td>
                            <td>The LUID of the Tableau Cloud site. Primarily used to reference content via the REST API.</td>
                        </tr>
                        <tr>
                            <td>Site Name</td>
                            <td>String</td>
                            <td>Name of the Tableau Cloud site.</td>
                        </tr>
                        <tr>
                            <td rowspan="8">Token</td>
                            <td>Expires At</td>
                            <td>Date-time</td>
                            <td>Date and time the token expires in UTC. Applies to PAT and OAuth Client tokens.</td>
                        </tr>
                        <tr>
                            <td>GUID</td>
                            <td>String</td>
                            <td>Unique ID of the token. Applies to PAT and OAuth Client tokens.</td>
                        </tr>
                        <tr>
                            <td>Issued At</td>
                            <td>Date-time</td>
                            <td>Date and time the token was issued in UTC.</td>
                        </tr>
                        <tr>
                            <td>Last Used At</td>
                            <td>Date-time</td>
                            <td>Date and time the token was last used in UTC. Applies to PAT and OAuth Client tokens.</td>
                        </tr>
                        <tr>
                            <td>Owner Email</td>
                            <td>String</td>
                            <td>Email address of the token owner.</td>
                        </tr>
                        <tr>
                            <td>PAT Name</td>
                            <td>String</td>
                            <td>Name of the personal access token. Applies to PATs.</td>
                        </tr>
                        <tr>
                            <td>Token Identifier</td>
                            <td>String</td>
                            <td>Uniquely identifies a row of data using the GUID for PAT and OAuth Client tokens and Asset Key ID for OAuth Database tokens.</td>
                        </tr>
                        <tr>
                            <td>Token Type</td>
                            <td>String</td>
                            <td>An enumerated value for the token type. Either personal access token (PAT), OAuth Client, or OAuth Database.</td>
                        </tr>
                        <tr>
                            <td>-</td>
                            <td>Admin Insights Published At</td>
                            <td>Date-time</td>
                            <td>Date and time the Admin Insights data source was last published in UTC.</td>
                        </tr>
                    </tbody>
                </table>