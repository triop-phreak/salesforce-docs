---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76f4614fc3a59b1c412f5ffa8e5a3b662e26ac7cd6d65f2da4e749f3e11f3a51
title: Rotate an OAuth 2.0 Secret
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-app-development/rotate-oauth2-secret.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/rotate-oauth2-secret.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17def948b0ee7404ff095cfa227b74154669e1d2e5b10eeeee25c1d33a021904
products:
  - Marketing Cloud Engagement
---
# Rotate an OAuth 2.0 Secret

Rotate the client secrets used in your [OAuth 2.0 integrations](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/create-integration-enhanced.md) regularly to maintain security. Rotating client secrets at least every 180 days is a good security practice. You can also rotate a secret if you lose access to it.

| User Permissions Needed        |       |
| ------------------------------ | ----- |
| To generate and stage a secret | Admin |
| To activate a secret           | Admin |

In Marketing Cloud Engagement, rotating a secret involves three steps:

1. Generate and stage a client secret.
2. Update your external apps and integrations to use the staged secret.
3. Activate the staged secret, which deactivates the current secret and replaces it with the staged secret.

**important:** Client secrets for API integrations expire 180 days after they’re generated. To see expiration dates for all of your client secrets, see the summary table on the Installed Packages page in Setup.

## Generate and Stage a New Secret

To generate and stage a new secret, use the Marketing Cloud Engagement web interface. You can generate a new secret no more than one time in a 5-minute period.

**important:** If you previously generated a staged secret but never activated it, it’s replaced when you generate a new staged secret.

1. In Setup, in the Quick Find box, enter `packages`, and then click **Installed Packages**.
2. Select the package that you want to generate a new client secret for.
3. In the Staged Secret section, click **Generate**.
4. Enter a description for the new client secret, and then click **Next**.
5. Save the client secret in a secure location. After you click **Finish**, you can’t view the client secret again.
6. Click **Finish**.
7. Wait for 5 minutes after staging the secret. After 5 minutes, you can activate the secret or issue authentication requests that use it.

After you stage the secret, Marketing Cloud Engagement accepts authentication requests that use either the staged secret or the active secret. This behavior helps you rotate secrets while minimizing downtime.

## Activate a Staged Secret

When you’re ready to begin using the new staged secret, activate it. Activating a staged secret deactivates the previous secret and makes the staged secret active. You can activate no more than one secret every 5 minutes.

**important:** When you activate the staged secret, the previously active secret is immediately deactivated. After you deactivate a secret, you can’t reactivate it.

For security purposes, after you activate a secret, the details page for the installed package obfuscates the secret.

1. Update your external apps and clients to use the staged secret. After you activate the staged secret, your apps can no longer authenticate by using the previously active secret.
2. In Setup, in the Quick Find box, enter `packages`, and then click **Installed Packages**.
3. Select the package that contains the secret that you want to activate.
4. In the Staged Secret section, click **Activate**.

## Secret Format

All secrets generated after March 2026 begin with the prefix `SFMC_` followed by 51 characters and an 8-character checksum. Treat your secrets like you would treat any other type of password. To protect your critical systems, monitor your public repositories and cloud file stores for credentials that follow this pattern.
