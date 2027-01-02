---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2a76eb12077aa8bc3956c75144abc83b47604eb326b6dcc1c4548604d332382
title: Prepare for a GitHub Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/github/c360-a-prepare-fora-github-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-fora-github-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86f060b2b59e56da80499f1cb3d4605e9f3bdf100330154da7b38689764c06e3
products:
  - Data 360
---
# Prepare for a GitHub Connection

To set up your GitHub repository with Data 360, you need to provide some details. Gather this information before you get started.

Select a method for authentication:

- Personal Access, which requires a GitHub Personal Access Token and a URL
- OAuth App, which requires a OAuth Client ID and Secret, a GitHub Personal Access Token, and an API URL.

## Workflow: Personal Access Authentication

### Step 1: Generate a GitHub Personal Access Token

In GitHub, follow [these instructions](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens) to generate a Classic Personal Access Token. You must use a GitHub account that has read and write access to the repository you want to use for connecting to Data 360. Ask your GitHub repository maintainer for help if required.
Keep in mind:

- When creating the token, set the expiration date to never expire.
- When the token appears in the GitHub UI, click the copy button and save this token in a safe location. You need it later.

**note:** After generating the token, you can’t see it again. Save it in a secure location. If you need to regenerate the token, you must reconfigure the connector with the new token information. Otherwise, the connector breaks.

### Step 2: Provide a URL

Copy the full URL to your repository, for example, `https://api.github.com` for
GitHub.com or `https://github.enterprise.com/api/v3` for GitHub Enterprise.
Your actual URL can differ depending on your Domain Name System (DNS).
Once you’ve located the URL, proceed to [Repository ID](#repository-id).

## OAuth App Authentication

### Step 1: Register an OAuth App

This procedure requires you to register an OAuth app under your organization.

See the GitHub [documentation](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/creating-an-oauth-app) for details.
As part of the process you will be shown a **Client ID** and a **Client Secret**.
Make sure to copy and save the Client Secret when it displays.
You cannot view it again after you close the window.

### Step 2: Personal Access Token

In GitHub, follow these [instructions](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)
to generate a Personal Access Token. You must use a GitHub account that has read and write access to the repository you want to use for connecting to Data 360.
If your integration uses the OAuth flow to Log in with GitHub, it may generate a token for you after you click Save.
If it asks for a token, create a Fine-grained token or Classic token with the `repo` and `read:user` scopes.

Ask your GitHub repository maintainer for help if required.

Keep in mind:

- When creating the token, set the expiration date to **never expire**. Otherwise,
  you have to regenerate the token and create a new connector each time the token expires.
- When the token appears in the GitHub UI, click the copy button and save this token in a safe location. You need it later.

**note:** After generating the token, you can’t see it again. Save it in a secure location.
If you need to regenerate the token, you must reconfigure the connector with the new token information.
Otherwise, the connector breaks.

## Retrieve OAuth Client ID

To locate your OAuth Client ID:

1. From GitHub, click your user avatar.
2. Go to **Settings** > **Developer settings** > **OAuth Apps**.
3. Click on the specific application name for which you need the Client ID.
4. The application's settings page opens, displaying your Client ID next to a label of the same name.
   The Client ID is a public identifier and is always visible.

## Retrieve OAuth Client Secret

When the Client secret is generated it displays only **once**.
If you don't have your client secret, use this procedure to generate a new one.

To regenerate an OAuth Client secret:

1. From your GitHub repository screen, click your user avatar.
2. Go to **Settings** > **Developer settings** > **OAuth Apps**.
3. Click on the specific application name for which you need the client secret.
4. On the page, go to **Client secrets** and click the button to **Generate a new client secret**.
5. Confirm, if prompted.
6. The new secret displays. Copy and save the new secret in a secure location, as you won't be able to view it again after you leave the page.

## API URL

After you locate the URL, proceed to [Repository ID](#repository-id).
The API URL tells Data 360 where to send requests.

- **Standard GitHub**: Use `https://api.github.com`.
- **GitHub Enterprise**: The URL format is similar to: `https://[hostname]/api/v3`.

To learn more, read the GitHub documentation on [GitHub REST API Endpoints](https://docs.github.com/en/rest/authentication/endpoints-available-for-github-app-installation-access-tokens?apiVersion=2022-11-28).

## Repository ID

In the address bar for your repository, the repository ID appears after your username,
for example,
`https://github.com/GHUser/RepoID`. Copy **both** the `GHUser` and `RepoID`. For example: `GHUser/RepoID`.

Alternatively, using the [GraphQL API Explorer](https://docs.github.com/en/graphql/overview/explorer), run this command. Replace the `owner` and `repo_name` with the actual information:
`gh api graphql -f query='query{repository(owner: "owner", name: "repo_name"){id}}'`

## Add Labels to GitHub Content

Use labels to classify and filter your content. When your GitHub connector runs, only specified items are ingested into Data 360. Read more about [Managing labels](https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/managing-labels).

## Next Step

- [Set Up a GitHub Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-setup-github-connection.md)
