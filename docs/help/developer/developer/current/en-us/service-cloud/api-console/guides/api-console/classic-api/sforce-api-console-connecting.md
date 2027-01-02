---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a212e20f25f7ac1d24131ac4797a0efde8cad1280f6442fbfcefb2aef49c820
title: Connect to the Toolkit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/sforce-api-console-connecting.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-connecting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7789b35895a8180ec075d1999a2c9fd6564667b06af1e77491ce211f7aaaf05c
products:
  - Service Cloud
---

# Connect to the Toolkit

The first portion of any JavaScript code that uses the Salesforce Console Integration Toolkit must make the toolkit available to the JavaScript code. The syntax for this is different depending on whether you are embedding JavaScript in a Visualforce page or in a third-party domain.

**note:** Due to third-party cookie restrictions in modern web browsers, Visualforce pages can’t load in Salesforce Classic console apps when third-party cookies are disabled. See [Visualforce Limitations in Salesforce Classic When Third-Party Cookies are Blocked](https://help.salesforce.com/s/articleView?id=003786014&type=1).

The version of the Salesforce Console Integration Toolkit is in the URL.

-   For Visualforce pages or any source other than a custom `onclick` JavaScript button, specify a `<script>` tag that points to the toolkit file.

    ```html
    <apex:page>
              <script src="/support/console/68.0/integration.js" type="text/javascript"></script>
         ...
    </apex:page>
    ```

    For Visualforce, a relative path is sufficient to include `integration.js`, and is recommended.

-   For a third-party domain, insert this `<script>` tag.

    ```html
    <script src="https://MY_DOMAIN_NAME--PACKAGE_NAME.vf.force.com/support/console/68.0/integration.js" type="text/javascript"></script>
    ```

    Where `MY_DOMAIN_NAME` and `PACKAGE_NAME` are variables.


**See Also**  


-   [*Salesforce Help*: My Domain URL Formats](https://help.salesforce.com/s/articleView?language=en_US&id=sf.domain_name_app_url_changes.htm)

