---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e0205cd7d5b3cbe60373cdfe00ab502910d8a701a7fdcb7bc4948893f178662
title: Prepare Your Jira Unstructured Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/jira/c360-a-prepare-jira-unstructured-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-jira-unstructured-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72ab92767f640d4abe2217120018b90ec9e151d6d19063216416d54e1ec931cb
products:
  - Data 360
---
# Prepare Your Jira Unstructured Connection

Create a connection to ingest data from Jira into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:
To set up your Jira projects with Data 360, gather Jira administration details.

- Get a Jira User Email
- Get a Jira Base URL
- Get a Jira User Token
- Get the Jira Project Key

## Get a Jira User Email

1. Get the email address of the Jira user who has permission to view and edit the projects you want to ingest.
   For example, the Jira administrator.
2. You can find the account details the in the settings of your Jira account. Click your avatar to access the details.
3. Open your settings and copy the email address. For example: `your.name@yourdomain.com`.

## Get a Jira User Token

Use this procedure to create a Jira User Token (also known as an Atlassian API Token)

**note:** If you already have an Atlassian API token, you can use the same credentials and skip this procedure.

**To Generate a User Token**:
The following instructions are also available in the [Jira documentation](https://support.atlassian.com/atlassian-account/docs/manage-api-tokens-for-your-atlassian-account/#Create-an-API-token_).

1. Navigate to [Atlassian](https://id.atlassian.com/manage-profile/security/api-tokens).
2. Select **Create API token**.
3. From the dialog that appears, give the token a concise Label so you can identify it from other tokens and select **Create**.
4. **Copy** the token to a file (in a text file, for example) and save it. You will need this information to create the connection in Data 360.

**important:** After you create the token you can’t view it again. Save it in a safe place.
If you lose it after you’ve set up the Jira connector,
you will need to generate it again and add the new credentials to your Jira connector settings,
or re-create the Jira connector.

## Get a Jira Base URL

From your Jira Administrator, get the URL for the Jira instance. For example:
`https://domain.atlassian.net`. Instructions are available on the Atlassian website - [Configuring the base URL](https://confluence.atlassian.com/adminjiraserver/configuring-the-base-url-938847830.html)

## Get the Jira Project Key

From your Jira Administrator, get the Jira project key. For example:
`https://yourdomain.atlassian.net/jira/software/projects/project-name/boards/188`
Copy the **project name** from the project key to a file (in a text file, for example) and save it.
You will need this information to create the connection in Data 360.

## Next Step

- [Set Up a Jira Unstructured Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-setup-jira-unstructured-connection.md)
