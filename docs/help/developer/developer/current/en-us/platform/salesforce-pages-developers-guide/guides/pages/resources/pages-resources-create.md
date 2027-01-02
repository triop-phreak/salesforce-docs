---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a95b32cf2ac5ecf8008d846c90f7ad6b37d345ab6bbd91c3d7c6cec1d7a2327
title: Creating a Static Resource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/resources/pages-resources-create.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-resources-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11d4462fc50fafb8e1349cc564925b74c8940f5b56cca1cfd71d759d70ac7a6c
products:
  - Salesforce Platform
---

# Creating a Static Resource

You can use static resources to upload content that you can reference in a Visualforce page, including archives (such as .zip and .jar files), images, style sheets, JavaScript, and other files. You can use static resources only within your org, so you can’t host content here for other apps or websites.

## Before You Begin

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience|
|Available in: **Contact Manager**, **Group**, **Professional**, **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions|

|User Permissions Needed| |
|-----------------------|--|
|To create static resources:|Customize Application|

1.  From Setup, in the Quick Find box, enter `Static Resources`, and then select **Static Resources**.

2.  To create a static resource, click **New**.

3.  Enter a name that identifies the resource in Visualforce markup.

    This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

    **note:** If you reference a static resource in Visualforce markup and then change the name of the resource, the Visualforce markup is updated to reflect that change.

4.  If needed, specify a description for the static resource.

5.  To upload a static resource, click **Browse** and then select a local file.

    A single static resource can be up to 5 MB, and an org can have up to 250 MB of static resources, total.

    **note:** If you use WinZip to compress static resource files, you must install the most recent version. Older versions of WinZip can cause a loss of data.

6.  Set the cache control for user sessions, including API and Experience Cloud user sessions.

    If set to private, the static resource is accessible to all authenticated users. The static resource is stored on the Salesforce server in a user’s individual cache for the duration of the session.

    **note:** If a Salesforce Site has guest user profile restrictions based on IP range or login hours, the cache control for static resources is set to private. A Salesforce Site with guest user profile restrictions caches static resources only within the browser. If a previously unrestricted Salesforce Site becomes restricted, it can take up to 45 days for the static resources to expire from the Salesforce cache and any intermediate caches.

    If set to public, the static resource is accessible to all internet traffic, including unauthenticated users, after it’s cached. The resource is stored on the Salesforce server in a shared cache, which results in faster load times.

    For technical information about cache control, see the W3C specifications for [HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html).

7.  Save your changes.


