---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8f98a2afa9c779c788e4ace6b8cbbf146b11dfa01c730a2306d4d1464c64c4d1
title: Step 6. Monitor and Manage
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/apim-home/api-led-operate.md
canonical_url: https://docs.mulesoft.com/apim-home/api-led-operate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cf85a4d55c235ba7609e89f1d5d7ed2711199f021a83b836bff09fd6dc3921e8
description: MuleSoft Documentation Site
products:
  - Get Started with API Management
latest: true
---
---
product: Get Started with API Management
keywords: runtime manager, api-led connectivity, application monitoring, application health, application logs, anypoint platform
---

# Step 6. Monitor and Manage

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In this final step, you’ll learn how to monitor your deployed API using Runtime Manager, your
operations dashboard for CloudHub applications.

## Step 6.1: Access Runtime Manager

1.  From Anypoint Platform, navigate to
    [Runtime Manager](https://anypoint.mulesoft.com/cloudhub/#/console/home/applications).

2.  Make sure you’re viewing the **Sandbox** environment.

3.  Select your **hello-world-impl** application.

    The dashboard opens.

## Step 6.2: View Application Health

The dashboard shows real-time metrics:

**Status**

Running (green) means your API is healthy.

**Replicas**

Shows **1/1** (1 running replica out of 1 expected).

**Last Updated**

The last time the application was updated.

**Mule Messages**

The number of Mule messages the application has processed. Send a few test requests from Postman and
watch the **Mule Messages** graph update.

**Average Response Time**

The average response time of the application.

**Errors**

The number of errors the application has encountered.

## Step 6.3: View Application Logs

Logs help you troubleshoot and understand what your application is doing.

1.  In Runtime Manager, click **Logs** in the left menu.

2.  You’ll see recent log entries.

3.  Send a request to your API from Postman.

4.  Refresh the logs to see your Logger message:

    ```text
    INFO  [hello-world-impl].get:\greeting  Received greeting request for name: World
    ```

5.  Use log filters:

    **Log Level**

    Filter by INFO, WARN, or ERROR.

    **Search**

    Find specific text.

    **Time Range**

    View logs from the last 30 days.

    Logs show every request, error, and Logger message from your application.

## Step 6.4: Understand Your Application URL

Your application URL has this structure:

```text
https://hello-world-impl-jsmith.<space-domain>.cloudhub.io/api/greeting
```

- `hello-world-impl-jsmith`: Your unique application name

- `<space-domain>`: Your Shared Space’s domain

- `/api/greeting`: Your API endpoint path

This URL is publicly accessible and automatically includes:

- HTTPS/TLS encryption

- Load balancing across replicas

- Distributed Denial-of-Service (DDoS) protection

- Automatic scaling

## Step 6.5: Test from Anywhere

Your API is now accessible from any device:

- Test the API from your phone’s browser.

- Share the URL with teammates.

- Call the API from other applications.

- Use the API in front-end web apps.

Try it! Open a browser on any device and visit:

```text
https://your-app-url.cloudhub.io/api/greeting?name=World
```

You’ll see your greeting in the browser.

## What You Learned

Congratulations! You’ve completed the full API development lifecycle:

1.  Designed an API spec with Anypoint Code Builder

2.  Developed the API implementation in Anypoint Code Builder

3.  Tested the API locally with debugging tools

4.  Deployed the API to CloudHub 2.0

5.  Verified and monitored the API in Runtime Manager

## Clean Up (Optional)

To remove your tutorial application and free up resources:

1.  In Runtime Manager, click your application.

2.  Click **Settings** > **Delete Application**.

3.  Confirm deletion.

Your application is stopped and removed from CloudHub 2.0.

## Learn More

Ready to build more complex APIs? Explore:

- [More Anypoint Code Builder Tutorials](https://docs.mulesoft.com/anypoint-code-builder/tutorials)

- [Connectors for Databases, Salesforce, SAP, and more](https://docs.mulesoft.com/connectors/)

- [DataWeave for Data Transformation](https://docs.mulesoft.com/mule-runtime/latest/dataweave)

- [API-Led Connectivity Patterns](https://www.salesforce.com/blog/api-led-connectivity/?bc=OTH)

[Step 5. Deploy the API to CloudHub 2.0](https://docs.mulesoft.com/apim-home/api-led-deploy)
