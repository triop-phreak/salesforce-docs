---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c0eb213ed55b4c99bc83d3e17206afb35d08115da927e64af32ea44d5eac781
title: Regenerate Cache Batch Process
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-regenerate-cache-batch-process.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-regenerate-cache-batch-process.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d4118076f3ba504cf1499e534b20330f63178d57971635d7981662e7d111fef
products:
  - Industry Solutions
---
# Regenerate Cache Batch Process

You can update the existing cache when changes to your product catalog are made by running the Regenerate Cached API Records job from the CMT Administration screen.

For an overview of Digital Commerce caching, see [Digital Commerce API Caching](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-digital-commerce-api-caching.md).

To run the Regenerate Cached API Records job:

1.  Navigate to the **Vlocity CMT Administration** screen.

2.  Click **Start** next to **Regenerate Cached API Records**.

    If the catalog has been modified, this job regenerates the cached API response objects based on the modified sales catalog and product models.

3.  Click **OK**. You receive a confirmation about whether the job has run successfully.
