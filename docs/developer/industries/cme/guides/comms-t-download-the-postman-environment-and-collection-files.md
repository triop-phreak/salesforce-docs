---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74176947ff4483350600fd8820818bf4b312390e0f6b33aedfc7530a9d9999b6
title: Download the Postman Environment and Collection Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-download-the-postman-environment-and-collection-files.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-download-the-postman-environment-and-collection-files.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1782493f735ad6cd3e8614926e5cac180010976e0a202ad05ac925f20f9be16
products:
  - Industry Solutions
---
# Download the Postman Environment and Collection Files

To make configuring Postman easier, Salesforce provides a template environment file and a preconfigured collection file that you can import into Postman.

1.  To download the collection file, click [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m0000005umv/X8mm38e.7nCeHE52342fSYgZVFnI9ANWfr0Q2iJJjd8).

2.  To download the environment file, click [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m0000005umu/ylHiaMX54l5.SlvjJDhAN1qXnfKgjva5RXvIL2CJufY).

3.  Rename the environment file and open it in a text editor.

4.  Change the `name` value from `Salesforce Template Environment` to a more descriptive environment name.

5.  In the file, set the `url` value to `https://login.salesforce.com` or `https://test.salesforce.com` depending on the org type.

6.  Set the `baseUrl` to your org's hostname with `/services/apexrest/vlocity_cmt` appended. For example `https://demo.my.salesforce.com/services/apexrest/vlocity_cmt`.

7.  Set the `username` and `password` values to your username and password. So far, the file looks something like this:

    ```nolang
    {
      "id": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "name": "Cache API Test Environment",
      "values": [
        {
          "key": "url",
          "value": "https://login.salesforce.com",
          "enabled": true
        },
        {
          "key": "baseUrl",
          "value": "https://demo.my.salesforce.com/services/apexrest/vlocity_cmt",
          "enabled": true
        },
        {
          "key": "version",
          "value": "48.0",
          "enabled": true
        },
        {
          "key": "username",
          "value": "me@example.com",
          "enabled": true
        },
        {
          "key": "password",
          "value": "p@s$w0rd",
          "enabled": true
        },
    ...
    ```

8.  Save the file, but keep it open so you can add more values to it in the next task.

[Set Up a Connected App for Postman](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-set-up-a-connected-app-for-postman.md)
