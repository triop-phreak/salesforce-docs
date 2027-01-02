---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 536cfd9064fbdbc8e1142bace66270ed77aa98475101244d2b8441221e312325
title: Install cURL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/quickstart/asynch-api-quickstart-set-up-client.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-quickstart-set-up-client.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd1199ab69ac777c9365f6b2eab593151724f476f2b4506e2ccd4b11b4cbdb54
products:
  - Salesforce Platform
---



# Install cURL

The Bulk API uses HTTP GET and HTTP POST methods to send and receive CSV, XML, and JSON content, so it’s simple to build client applications using the tool or the language of your choice. This quick start uses a command-line tool called cURL to simplify sending and receiving HTTP requests and responses.

cURL is pre-installed on many Linux, Mac, and Windows systems. If cURL isn’t pre-installed on Windows, users can download a version at [curl.haxx.se/](http://curl.haxx.se/). When using HTTPS on Windows, ensure that your system meets the cURL requirements for SSL.

**note:** cURL is an open-source tool and isn’t supported by Salesforce.


## Escaping the Session ID or Using Single Quotes on Mac and Linux Systems

When running the cURL examples, you can get an error on Mac and Linux systems due to the presence of the exclamation mark special character in the session ID argument. To avoid getting this error, use one of these solutions:

-   Escape the exclamation mark (!) special character in the session ID by inserting a backslash before it (\\!) when the session ID is enclosed within double quotes. For example, the session ID string in this cURL command has the exclamation mark (!) escaped:

    ```nolang
    curl https://MyDomainName.my.salesforce.com/services/async/68.0/job 
    -H "X-SFDC-Session: 00DE0X0A0M0PeLE\!AQcAQH0dMHEXAMPLEzmpkb58urFRkgeBGsxL_QJWwYMfAbUeeG7c1
    EXAMPLEDUkWe6H34r1AAwOR8B8fLEz6nEXAMPLE"
    ```

-   Enclose the session ID within single quotes. For example:

    ```nolang
    curl https://MyDomainName.my.salesforce.com/services/async/68.0/job 
    -H 'X-SFDC-Session: sessionID'
    ```


