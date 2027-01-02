---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d67a09561d0f586e015488c653dd12b36a4db6fc61ba921bb9100d1e82f94364
title: Create Developer Hub and Namespace Orgs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-hub-namespace-orgs.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-hub-namespace-orgs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b44831ca4c2845922dba49c29cc2a42a632bb09cca01772153bba46b59da451c
products:
  - Service Cloud Voice
---

# Create Developer Hub and Namespace Orgs

Link a Developer Hub to a namespace org to use the Salesforce Developer Experience to develop a second-generation package.

1.  Create an org with Dev Hub features enabled.


    1.  Create a Developer Edition org.

    2.  Enable Lightning Experience.

    3.  Enable Dev Hub features: From Setup, enter `Dev Hub` in the Quick Find box and select **Dev Hub**. Then, click **Enable**. After you enable Dev Hub, you can’t disable it.

    4.  Enable Unlocked Packages and Second-Generation Managed Packages.

2.  Create a namespace org.


    1.  Create a Developer Edition org.

    2.  Enable Lightning Experience.

    3.  [Create a namespace](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/namespaces_creating.htm).

        **note:** Choose your namespace carefully. If you’re trying out this feature or need a namespace for testing purposes, choose a disposable namespace. Don’t choose a namespace that you want to use in the future for a production org or some other real use case. After you associate a namespace with an org, you can't change it or reuse it.

    4.  In the Dev Hub org, use Namespace Registry to register the namespace that you created. To learn more, see [Link a Namespace to a Dev Hub Org](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_reg_namespace.htm).

    5.  In the `sfdx-project.json` file, specify your namespace using the **namespace** attribute.

3.  [Create an external client app](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm) in your Dev Hub org for authorization. The app allows you to set the refresh token timeout, specify IP ranges, and more. Use any name; for example, Dev Hub ECA.

    **note:** We recommend using an external client app for authorization instead of a connected app. Starting in Spring ’26, customers can’t create a connected app unless they request the ability to create connected apps from Salesforce Support. To migrate a preexisting connected app, see [Create an External Client App from a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.migrate_connected_app_to_external_client_app.htm).

4.  To authenticate into the dev hub, use the following Salesforce CLI command. For _HUB_ORG_ALIAS_, choose any name. For _CLIENT_ID_, use the consumer key. For _INSTANCE_URL_, use [https://login.salesforce.com](https://login.salesforce.com). (To find the consumer key, see Step 5.)

    ```nolang
    sf org login web --set-default-dev-hub --alias [HUB_ORG_ALIAS] --client-id [CLIENT_ID] —instance-url [INSTANCE_URL]
    ```

5.  You are prompted for the external client app secret. To retrieve it and the consumer key:


    1.  From Setup, enter `External Client App Manager` in the Quick Find box and click **External Client App Manager**.

    2.  Select the external client app for your integration.

    3.  On the Settings tab, open the OAuth Settings section and click **Consumer Key and Secret**.

    4.  Verify your identity with the verification code sent to the email address of your Salesforce account.

    5.  Copy the consumer key and secret.
