---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d67cceb598ff196f26f4b58169ef57929b1fb74545c5edb0f5894d14ad484c3d
title: Create External Credentials for the Facebook Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/facebook/c360-a-facebook-cred.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-facebook-cred.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ae68e65248602ee805245b93833c8a6e29ba730f14097473410137ef09ad33b
products:
  - Data 360
---
# Create External Credentials for the Facebook Connector (Beta)

To ingest data from Facebook to Data 360, set up an external credentials for Facebook.

Create an [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5) for OpenId before completing these steps.

1.  From Setup, in the Quick Find box, enter `Named Credentials`. Then select **Named Credentials** (1).

    ![namedcredential definition](https://developer.salesforce.com/media/NamedCred_13Aug2024.png)

2.  On the External Credentials tab (2), click **New**.

    1.  Enter a label and name for your external credentials. The name can’t contain spaces. You can use underscores.

    2.  For Authentication Protocol, select **OAuth 2.0**.

    3.  For Authentication Flow Type, select **Browser Flow**.

    4.  For Scope, Salesforce recommends adding this list: user_birthday, user_photos, user_videos, user_likes, user_hometown, user_location, read_insights, pages_manage_metadata, pages_read_engagement, pages_read_user_content, pages_messaging, business_management, instagram_basic, instagram_manage_insights.

    5.  For Authentication Provider, select the provider you created.

    6.  Click **Save**.

3.  Add principal to external credentials

    1.  In the external credentials that you created, under Principals, click **New**.

    2.  Enter the parameter name. You can include spaces.

    3.  For Identity Type, select **Named Principal**.

    4.  Set the Sequence Number to `1`.

    5.  Click **Save**.

4.  Authenticate your external credentials.

    1.  Under Principals, from the Actions dropdown menu, select **Authenticate.**

    2.  Follow the authentication flow and confirm access permissions.

    3.  To connect Data Cloud to Facebook, click **Allow**.

        After you authenticate, the status changes to Configured.

5.  Define the named credentials.

    1.  In the Named Credentials Tab, click **New**. Then enter a label and name. The name can't contain spaces, but you can use underscores.

    2.  For the URL, enter `https://www.Facebook.com`.

    3.  For external credentials, select the credentials that you created.

    4.  Click **Save**.

6.  Enable external credentials access.

    1.  From Setup, in the Quick Find box, enter `Profiles`. Then select it.

    2.  Click **System Administrator**

    3.  On the Enable External Credentials Principal Access tab, click **Edit**.

    4.  Add the external credentials principal that you created to the Enabled External Credentials Principals column.

    5.  Click **Save**.

## Next Step

- [Set Up a Facebook Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-facebook-connection.md)
