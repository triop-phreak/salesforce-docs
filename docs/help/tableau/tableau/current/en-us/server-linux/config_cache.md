---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50aa77a9e87f5616cff8840bdc19a8533f8045f537821f679138168484ed5f04
title: Configure Data Cache
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/config_cache.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 194351974868e6a9b48c00d13fd4ce574f1cdbdc63e1bede61f4a40803cae47b
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[Skip to main content](#main-content)

# Configure Data Cache

Views published to Tableau Server are interactive and sometimes have a live connection to a database. As users interact with the views in a web browser, the data that is queried gets stored in a cache. Subsequent visits will pull the data from this cache if it is available. By default, Tableau Server will cache and reuse data for as long as possible. You can change this behavior by configuring the caching option using the `[tsm data-access caching set](https://help.tableau.com/current/server-linux/en-us/cli_data-access.htm#caching-set)` command.

1. Run this command:
    
    `tsm data-access caching set -r <value>`
    
    Where <value> is one of these options:
    
    - **low or empty string (" )**. This is the default value and indicates that Tableau Server should configure cache and always use cached data when available.
    - <value>. "<value>" specifies the maximum number of minutes data should be cached.
    - **always** or **0** (zero). These values indicates that Tableau Server should always get the latest data and that the cache should be refreshed each time a page is reloaded.
2. Apply changes with the `tsm pending-changes apply` command. This will restart Tableau Server.