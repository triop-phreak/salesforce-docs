---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cab8b004ff44aacda3382d79d8ce3d642e956021f2cac55677c7b641a5f2b28
title: Client Browser Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformClientBrowserFunctions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformClientBrowserFunctions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d800a0dee56d092ffcba2665e9d339cb55e821f00cde31dc196ba02513c715e
products:
  - Marketing Cloud Engagement
---
# Client Browser Functions

Use the Response object to retrieve various types of HTTP Response object properties and platform application values. The server passes this information to the client browser during an HTTP interaction, so this object contains information for the browser to parse and render as directed.These methods return a null value when no HTTP Response object exists or if the given value doesn't exist in the header object.

## Additional Properties

You can use these properties as part of your calls. Each property returns a specific value associated with the Request object. If no valid Request object exists, the property returns a null or false value as applicable:

- ContentType

  - Sets or retrieves the content type for the HTTP Response object, such as text/html

- CharacterSet

  - Sets or retrieves the content type for the HTTP Response object, such as UTF-8
