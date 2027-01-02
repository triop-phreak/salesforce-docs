---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 602ab3f0dab4135114f3c436f03e7c52b6573da9f08b13407636b57adeae0f16
title: Configure Data Cache
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/config_cache.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4b9b63df3ee9cde0fdbb85e9dbddc4b834c115eb377a3b5bd5cbe7f95753771
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[Skip to main content](#main-content)

# Configure Data Cache

Views published to Tableau Server are interactive and sometimes have a live connection to a database. As users interact with the views in a web browser, the data that is queried gets stored in a cache. Subsequent visits will pull the data from this cache if it is available. By default, Tableau Server will cache and reuse data for as long as possible. You can change this behavior by configuring the caching option using the `[tsm data-access caching set](https://help.tableau.com/v0.0/server/en-us/cli_data-access.htm#caching-set)` command.

1. Run this command:
    
    `tsm data-access caching set -r <value>`
    
    Where <value> is one of these options:
    
    - **low or empty string (" )**. This is the default value and indicates that Tableau Server should configure cache and always use cached data when available.
    - <value>. "<value>" specifies the maximum number of minutes data should be cached.
    - **always** or **0** (zero). These values indicates that Tableau Server should always get the latest data and that the cache should be refreshed each time a page is reloaded.
2. Apply changes with the `tsm pending-changes apply` command. This will restart Tableau Server.