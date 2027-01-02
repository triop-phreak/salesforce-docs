---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 298a33b721d90e1f6f4564756d4296df0f64825b616e325a6374bb1619e7f517
title: Metrics Not Showing for Applications
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-community-manager/troubleshooting-metrics-not-showing-for-applications.md
canonical_url: https://docs.mulesoft.com/api-community-manager/troubleshooting-metrics-not-showing-for-applications
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fcc2ee032460d28e0ca7bf6ffa6cc9e1ae91fa88cc6422a127282da352f49d59
description: MuleSoft Documentation Site
products:
  - API Community Manager
latest: true
---
---
product: API Community Manager
---

# Metrics Not Showing for Applications

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

If the metrics aren’t showing for client applications on the **My Applications** details page, you
may not have the proper permissions to view the metrics. Ensure that you have the **Monitoring
Viewer** permissions.

1.  Log in to Anypoint Platform and go to **Access Management**.

2.  Select **Teams** and select **Community Users**.

3.  Select the **Permissions** tab, locate the business group, and click **Edit**.

4.  If **Monitoring Viewer** is not in the list, click **Done**.

5.  Click **Add permissions** and select **Anypoint Monitoring** > **Monitoring Viewer**.

6.  Click **Next**.

7.  Select all business groups that apply and click **Next**.

8.  Click **Add Permissions**.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
