---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cd02bb2202ed0e3c9e4e13f3729f7bfb53c468555154e34dff97373750298bc
title: Add API Endpoint to Remote Site Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_add_api_endpoint_to_remote_site_settings_64690.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_add_api_endpoint_to_remote_site_settings_64690.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7d2e8566b61b2a1c34a5c1ad807f2fa2b636249dd57d3419dfc401ad245d657
description: For ESM_checkServiceQualification API and ESM_checkAddressValidation API, you must add the base URL of your TMF API endpoint to remote site settings.
products:
  - Communications
release: "264"
---
# Add API Endpoint to Remote Site Settings

For ESM\_checkServiceQualification API and ESM\_checkAddressValidation API, you must add the base URL of your TMF API endpoint to remote site settings.

For more information about Remote Site Settings, see [Configure Remote Site Settings](https://help.salesforce.com/s/articleView?id=xcloud.configuring_remoteproxy.htm&type=5&language=en_US).

1. In your Enterprise Sales Management org, go to Settings and click Setup.
2. In Quick Find, enter and click Remote Site Settings.
3. Click New Remote Site.
4. Enter the Remote Site Name.
5. Enter the URL in the Remote Site URL. For example:
    
    ```
    http://demo8317683.mockable.io/
    ```
6. Select the Active checkbox.
7. Click Save.