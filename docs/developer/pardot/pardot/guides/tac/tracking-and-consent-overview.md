---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eaa28eb5b19605820266cb1b773ba7c1540e7871dca834e3fe273c1c90e90d1b
title: Tracking and Consent API Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/tac/tracking-and-consent-overview.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/tracking-and-consent-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 963b9582a4a5ec5389fa6a0a32ddbd82bbc2abe2f78bf9811779084206ad3ee6
products:
  - Marketing Cloud Account Engagement
---
# Tracking and Consent API Overview

The Tracking & Consent API provides functions for each step in the page view tracking process, giving you unparalleled control over how Account Engagement tracks page views. Use the API to implement your own solutions that cover your compliance needs and use cases.

![An image that represents the 4 basic steps used in the tracking and consent API](https://developer.salesforce.com/media/pardot/tac-overview.png)

To use the API:

1.  Retrieve the JavaScript file. The file includes the functions available in the Tracking and Consent JavaScript API.

2.  Initialize a queue. The queue makes sure that commands are executed sequentially.

3.  Configure the Tracker Data object. The object lets you set parameters for the activity and pass information between commands.

4.  Execute custom tracking logic. Execute your logic using the Tracking and Consent API functions.

See [Getting Started with the Tracking and Consent JavaScript API](https://developer.salesforce.com/docs/marketing/pardot/guide/tracking-and-consent-getting-started.html).
