---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af8e205e4af6cbf168ce757128a491cdda91e80f43f318953a40b9143c96cc5e
title: Create an External Client App for Apple iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-create-external-client-app-apple.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-create-external-client-app-apple.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3505e7aa548b59790c82d8435105990e3365406b2a85429ebf4eadd56932d3d6
products:
  - Mobile App
---

# Create an External Client App for Apple iOS

**note:** Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017) for more details.

To create a connected app, log in to your Salesforce Developer Edition org and perform these steps.

1.  From Setup, in the `Quick Find` box, enter `External Client`, and then select **External Client Apps Manager**.

2.  Either click **Edit Settings** in the action menu for an existing external client app, or click **New External Client App** to create a new one.

3.  If you’re creating a new external client app:


    1.  Enter a unique name for your connected app. The API name field is auto-filled.

    2.  Optionally, fill in other fields, such as a description for your connected app.

    3.  Enter a contact email address.

    4.  In the OAuth Settings section, select **Enable OAuth Settings**.

    5.  Enter a callback URL.

    6.  Select OAuth scopes. At a minimum, select **Access and manage your data (api)** and **Perform requests on your behalf at any time (refresh_token)**.

4.  Under Push Notification Settings, select **Enable Push**.

5.  For Mobile Platform, select **iOS**.

    When you select the **iOS** option, the dialog expands to show more settings.

    ![Expanded Settings Dialog](https://developer.salesforce.com/media/mobile-push-notifications/push-enabled_iOS_v2.png)

6.  Upload the Signing Key from your Apple developer account.

7.  Enter the Key Identifier from your Apple developer account.

8.  Enter the Team ID from your Apple developer account.

    ![Authentication Settings, illustrating steps 6-8.](https://developer.salesforce.com/media/mobile-push-notifications/push-enabled_steps_iOS.png)

    **note:** You can use authentication tokens, push certificates, or both. If a token is provided, Salesforce always uses the token. We also use Application Bundle ID when it's provided. We recommend using Application Bundle ID to avoid problems with your push notification settings.
