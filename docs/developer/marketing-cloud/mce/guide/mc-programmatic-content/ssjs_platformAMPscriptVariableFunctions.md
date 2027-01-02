---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4e50f82eac4943ccc847d3100e3c559e6a4334de97db08340076ab5b82adc15
title: AMPscript Variable Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformAMPscriptVariableFunctions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAMPscriptVariableFunctions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bc264b273ec30cf9719deb49eafdfa53100ddb1024cad0a35742a25c12820ed
products:
  - Marketing Cloud Engagement
---
# AMPscript Variable Functions

The Variable object retrieves values from declared AMPscript variables in the JavaScript context so that you can use both languages as needed. All variables must follow the AMPscript variable-naming syntax. Variable server-side JavaScript functions add the at (`@`) sign as a prefix to any variable that doesn't include it. Variable names are case-insensitive. Numbers and Booleans keep their data type and aren't converted to strings. These functions work only with AMPscript variables that are in the current context.
