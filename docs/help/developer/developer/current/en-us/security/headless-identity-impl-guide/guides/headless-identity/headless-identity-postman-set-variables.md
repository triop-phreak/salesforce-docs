---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffdcff2f9539eae505ccc0740e9ac35cf747bfe34481136ee2b803f3bcf9d9f9
title: Set Up Your Postman Workspace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/headless-identity-impl-guide/guides/headless-identity/headless-identity-postman-set-variables.md
canonical_url: https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-postman-set-variables.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cb9fa7a21f0e309978c941cbbd580122b55d866867d08bf23c78c1783e6ae08
products:
  - Security
---

# Set Up Your Postman Workspace

To get started with Postman, fork the public Salesforce Developers collection and set your variables.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience|
|Available in: **Enterprise**, **Unlimited**, and **Developer** Editions|

To work with this collection, you must have a Postman account that’s connected to Salesforce, meaning that the Salesforce Postman collection must be authorized to access your org. If you’re using Postman in a browser, you must also add the Postman URL patterns to your Cross-Origin Resource Sharing (CORS) allowlist. For instructions on completing these steps, see the [Quick Start: Connect Postman to Salesforce](https://trailhead.salesforce.com/content/learn/projects/quick-start-connect-postman-to-salesforce) Trailhead module.

**note:** If you’re using the Postman desktop app, you can skip configuring your CORS allowlist.

1.  If you haven’t already, fork the Salesforce Platform APIs collection from the public Salesforce Developers workspace. By forking the collection, you can modify it on your local workspace without changing the parent version.


    1.  Open the [Salesforce Developers workspace](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/overview).

    2.  In Collections, select **Salesforce Platform APIs**, click ![Postman icon with three dots](https://developer.salesforce.com/media/headless-identity-impl-guide/postman_three_dots_icon.png), and then select **Create a Fork**.

    3.  Name the fork, add it to your workspace, and click **Fork Collection**.

2.  Reset the collection variables to use your own.


    1.  Select the forked Salesforce Platform APIs collection in your workspace.

    2.  Select the **Variables** tab.

        The variables here apply to the entire Salesforce Platform APIs collection, so only a few of them are relevant to this example. You can ignore the ones that aren’t.

    3.  Replace the current value for `url` with your Experience Cloud site domain, such as MyExperienceCloudSite.my.site.com.

    4.  Replace the current value for `clientId` with your external client app consumer key.

    5.  Replace the current value for `redirectUrl` with `https://MyExperienceCloudSite.my.site.com/services/oauth2/echo`, where `https://MyExperienceCloudSite.my.site.com` is your Experience Cloud site domain. This value must match your external client app callback URL.

    The variable list also contains a `site` variable, which you can use to store an Experience Cloud site suffix if your site has one. For this example implementation, we didn’t add a suffix, so leave this value blank.

3.  To see the Headless Identity examples, expand the Salesforce Platform APIs collection, select **Auth**, and then select **Headless Identity API Demo**.


