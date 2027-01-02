---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cc091f97e2ddf2061044a769694f165c106a868b4c997aaf852404c8a38dfdd
title: Download Connector Logs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-connector-logs.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-connector-logs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ef25ad5afe314abf864d6a0a4e847af96f8b27a91413dde1861762f0c96f3bd
products:
  - Service Cloud Voice
---

# Download Connector Logs

Partners can log messages from their connector and then download these logged messages as a text file.

To enable logging, set `debugEnabled` to true in the `CapabilitiesResult` object that is returned as a result of the `getCapabilities()` method in the connector interface.

When `debugEnabled` is set to true, Settings in Omni-Channel has a new link titled “Download agent debug information” under Debugging. Click this link to download a text file that contains the data logged.

To log a message in the connector:

`import { log, Constants } from 'scv-connector-base';`

Example for logging an error message:

`log({message: "Log this error"}, Constants.LOG_LEVEL.ERROR);`

Example for logging an info message:

`log({anyobject: 1}, Constants.LOG_LEVEL.INFO);`

