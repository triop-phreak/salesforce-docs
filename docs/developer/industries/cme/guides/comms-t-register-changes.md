---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5cb85290ea2fe210a793b3720d0e096f5295cf7356138865180e9b79181b689
title: Register Changes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-register-changes.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-register-changes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2212d3e2d942e9c993a9d52fffeabc7b26c66c242084dd0e1b95b4fa29c3851
products:
  - Industry Solutions
---
# Register Changes

Change registration happens whenever there is any change made on the SObject(s) to which cache management listens.

There are triggers on the objects that capture the ID of the objects that were changed and register those changes in the cached API change table. A bulk insertion occurs if there are changes from a data upload, data migration, etc. The registration step only captures the changed object ID. False change captures are prevented with a pre-hook to the cachedAPIChange implementation class and custom logic that acts on the old data and on the new data.

With versioning enabled, the change capture mechanism remains as it is with the change object ID getting populated in the cached API change table with the change type as data. This data is then used by the Regenerate batch jobs.

![Cache Regeneration - Register Changes](https://developer.salesforce.com/docs/media/dc_registerchanges.png)
