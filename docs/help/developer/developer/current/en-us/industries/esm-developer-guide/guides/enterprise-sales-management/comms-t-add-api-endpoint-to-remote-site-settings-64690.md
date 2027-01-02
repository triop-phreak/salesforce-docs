---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d1fcd24a07cbbdfa14489d5295c89e855bce8b5eb6fc7d173aa5f6e1fbd63b9
title: Add API Endpoint to Remote Site Settings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-add-api-endpoint-to-remote-site-settings-64690.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-add-api-endpoint-to-remote-site-settings-64690.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a961c9b332a0980d8b674167a978d1c91a4f1bcc371ef8df14a2511a961bd91e
products:
  - Industry Solutions
---

# Add API Endpoint to Remote Site Settings

For ESM_checkServiceQualification API and ESM_checkAddressValidation API, you must add the base URL of your TMF API endpoint to remote site settings.

For more information about Remote Site Settings, see [Configure Remote Site Settings](https://help.salesforce.com/s/articleView?id=xcloud.configuring_remoteproxy.htm&type=5).

1.  In your Enterprise Sales Management org, go to Settings and click Setup.

2.  In Quick Find, enter and click Remote Site Settings.

3.  Click New Remote Site.

4.  Enter the Remote Site Name.

5.  Enter the URL in the Remote Site URL. For example:

    
    ```nolang
    http://demo8317683.mockable.io/
    ```

6.  Select the Active checkbox.

7.  Click Save.


