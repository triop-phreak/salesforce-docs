---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b166e5bb410b1d7ca9b198e123c545cd021ba2dfcac0dcc738cd8af3519fc8c4
title: Install the Web Services Connector (WSDL-Based APIs)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-developer-environment-tipsheet/guides/tip-sheets/salesforce-developer-environment-tipsheet/salesforce-developer-environment-wsc.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-developer-environment-tipsheet/guide/salesforce-developer-environment-wsc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d922a46082f8d129fefd5a2c1e66e3a188d17db98e026a47e5d56ba4da486097
products:
  - Salesforce Platform
---

# Install the Web Services Connector (WSDL-Based APIs)

The Lightning Platform Web Services Connector (WSC) is a high-performance runtime framework that makes using WSDL-based Salesforce APIs easier. To install the WSC, download the prebuilt .jar file from the Force MVN repository.

Before you use the WSC framework, make sure that you have a working of the Java JDK.

1.  Navigate to [https://mvnrepository.com/artifact/com.force.api/force-wsc](https://mvnrepository.com/artifact/com.force.api/force-wsc) in your browser.

2.  Select the WSC version you want to download. We recommend downloading the version that matches the API version of Salesforce that you’re using.

3.  To view all files, select **View All**.

4.  **note:** If you can’t find a pre-built version of WSC that works with the API version you’re using, you can build the .jar file from source. Navigate to [https://github.com/forcedotcom/wsc](https://github.com/forcedotcom/wsc) and follow the instructions on “Building WSC.”

    Download the file ending in `uber.jar`. For example, download the `force-wsc-57.0.0-uber.jar` file.

5.  Save the WSC .jar file in a known location. You use it to generate stub files with the WSDLs from your Salesforce organization.


