---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49423b57e9392d85dc7c48a5de41c43f105bb40df20cedcd312bf766ebd4d6a6
title: Integration Procedures for Enterprise Sales Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-integration-procedures-for-enterprise-salesmanagement-65388.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-integration-procedures-for-enterprise-salesmanagement-65388.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ba52051085c9b705ce679685f5d57e519f3611aa0967fc5f9750eb217505f46
products:
  - Industry Solutions
---

# Integration Procedures for Enterprise Sales Management

Every Enterprise Sales Management org includes a number of Integration Procedures that are used by Enterprise Sales Management.

**note:** Some components have been renamed to align with the naming conventions of Omnistudio Standard Runtime, to provide support for it.

Note that for the ESM_checkServiceQualification and ESM_checkAddressValidation IPs, you must add the base URL of your TMF API endpoint to remote site settings, as follows:

1.  In your Enterprise Sales Management org, go to Settings and click Setup.

2.  In Quick Find, enter, and click Remote Site Settings.

3.  Click New Remote Site.

4.  Enter the Remote Site Name.

5.  Enter the URL in the Remote Site URL. For example:

    
    ```nolang
    http://demo8317683.mockable.io/
    ```

6.  Select the Active checkbox.

7.  Click Save.


