---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c01281c3990173c0c5a231943fe3bd8e6f5699852ff59269a8135b5736c7b865
title: Configure Data Cache
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/config_cache.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eeeaa4d7575e7707c652e66563d5db848630746d23313e558d753e5bb96faf92
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[Skip to main content](#main-content)

# Configure Data Cache

Views published to Tableau Server are interactive and sometimes have a live connection to a database. As users interact with the views in a web browser, the data that is queried gets stored in a cache. Subsequent visits will pull the data from this cache if it is available. By default, Tableau Server will cache and reuse data for as long as possible. You can change this behaviour by configuring the caching option using the `[tsm data-access caching set](https://help.tableau.com/current/server-linux/en-gb/cli_data-access.htm#caching-set)` command.

1. Run this command:
    
    `tsm data-access caching set -r <value>`
    
    Where <value> is one of these options:
    
    - **low or empty string (" )**. This is the default value and indicates that Tableau Server should configure cache and always use cached data when available.
    - <value>. "<value>" specifies the maximum number of minutes data should be cached.
    - **always** or **0** (zero). These values indicates that Tableau Server should always get the latest data and that the cache should be refreshed each time a page is reloaded.
2. Apply changes with the `tsm pending-changes apply` command. This will restart Tableau Server.