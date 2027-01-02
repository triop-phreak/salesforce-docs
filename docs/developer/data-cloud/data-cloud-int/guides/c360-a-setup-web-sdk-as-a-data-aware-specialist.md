---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c8a273d12c00323da04f933e15d5f852c9710049fa426d9f5648c9c18a2f625
title: Set Up the Salesforce Interactions SDK (Data Cloud Architect)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/c360-a-setup-web-sdk-as-a-data-aware-specialist.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-setup-web-sdk-as-a-data-aware-specialist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1d5714a5f4f3c88ab90dd37f9346491a082cf3fd35132b6da6c8a2526a16582
products:
  - Data 360
---
# Set Up the Salesforce Interactions SDK (Data Cloud Architect)

The Data Cloud architect creates a sitemap and adds code to it. The architect shares the CDN URL and Sitemap with the website developer. The website developer completes their tasks at the same time.

| User Permissions Needed    |                                                             |
| -------------------------- | ----------------------------------------------------------- |
| To access Data Cloud Setup | System Admin profile or Data Cloud Architect permission set |

1.  In a Salesforce org with Data Cloud provisioned, go to **Data Cloud Setup**.

2.  Add the CDN link to the \<head> attribute of the website.

    1.  Follow the Data Cloud Module of the Salesforce Interaction Web SDK developer documentation.

    2.  Load the Salesforce Interaction Web SDK. Data Cloud loads the SDK to the website.

    To instrument the website, you can also use the Chrome extension.

3.  Create a sitemap.js file, and add the code to sitemap.js.

4.  Send the updated sitemap to the admin.
