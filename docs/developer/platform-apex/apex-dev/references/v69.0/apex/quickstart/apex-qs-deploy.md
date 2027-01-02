---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f173084109046422bc0a1accf526b5bcdb9d8e0b9aeda48d1ecdb6fd988c862
title: Deploy Components to Production
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/quickstart/apex-qs-deploy.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-deploy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6371457647cf479a55dc190c8dd1972d8f677b560b0b30df29da312cecf39b7
products:
  - Salesforce Platform
---

# Deploy Components to Production

In this step, you deploy the Apex code and the custom object you created previously to your production organization using change sets.

Prerequisites:

- A Salesforce account in a sandbox Performance, Unlimited, or Enterprise Edition organization.
- [The HelloWorldTestClass Apex test class.](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-test.md)
- A deployment connection between the sandbox and production organizations that allows inbound change sets to be received by the production organization. See “Change Sets” in Salesforce Help.
- “Create and Upload Change Sets” user permission to create, edit, or upload outbound change sets.

This procedure doesn't apply to Developer organizations since change sets are available only in Performance, Unlimited, Enterprise, or Database.com Edition organizations. If you have a Developer Edition account, you can use other deployment methods. For more information, see [Deploying Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/deploying/apex-deploying.md).

1.  From Setup, enter `Outbound Changesets` in the `Quick Find` box, then select **Outbound Changesets**.

2.  If a splash page appears, click **Continue**.

3.  In the Change Sets list, click **New**.

4.  Enter a name for your change set, for example, `HelloWorldChangeSet`, and optionally a description. Click **Save**.

5.  In the Change Set Components section, click **Add**.

6.  Select Apex Class from the component type dropdown list, then select the MyHelloWorld and the HelloWorldTestClass classes from the list and click **Add to Change Set**.

7.  To add the dependent components, click **View/Add Dependencies**.

8.  To select all components, select the top checkbox. Click **Add To Change Set**.

9.  In the Change Set Detail section of the change set page, click **Upload**.

10. Select the target organization, in this case production, and click **Upload**.

11. After the change set upload completes, deploy it in your production organization.


    1.  Log in to your production organization.

    2.  From Setup, enter `Inbound Change Sets` in the `Quick Find` box, then select **Inbound Change Sets**.

    3.  If a splash page appears, click **Continue**.

    4.  In the change sets awaiting deployment list, click your change set's name.

    5.  Click **Deploy**.

In this tutorial, you learned how to create a custom object, how to add an Apex trigger, class, and test class. Finally, you also learned how to test your code, and how to upload the code and the custom object using Change Sets.
