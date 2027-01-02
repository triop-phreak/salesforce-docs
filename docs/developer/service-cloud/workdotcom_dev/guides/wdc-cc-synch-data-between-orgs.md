---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56d9370b779264203f68e42bdfc6bb06a2184d3a96bba4c35fc1e2338defea24
title: Synchronize Work.com Data Between Orgs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-cc-synch-data-between-orgs.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-synch-data-between-orgs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 451d83ee2563340ec78fa7a80980d17a93397514669d6627d6ab91ad309f6a3f
products:
  - Work.com
---

# Synchronize Work.com Data Between Orgs

Users are encouraged to install and use Work.com in an org dedicated to Work.com. This may result in scenarios where data in an existing org has to be migrated or kept in synch with a new Work.com org.

When keeping orgs in synch, avoid using bi-directional synchronization, as manual conflict management between org data will be required. Instead, we recommend having a single “source of truth” org. If a data change occurs in a different org, use Salesforce APIs to make the change in the “source of truth” org first, and then synchronize the change back to the org where the change initially occurred.

If other orgs only need read-only access to Work.com org data, use Salesforce Connect to display the Work.com org data in the other orgs. If Salesforce Connect won’t work for your scenario, you can use Salesforce API calls to query the Work.com org. For example, you could use on-demand API calls in your Lightning Web Components to query your Work.com org data, and display the data in your component.

Consider doing initial data synchs followed by smaller incremental data synchs. A strategy might work as follows:

-   Run an initial data load job to move data to the new org.
-   Run nightly or hourly incremental data load jobs to keep orgs in synch.
-   If a record is updated in the new org, use Salesforce APIs to update the existing org first, and then migrate that incremental change back to the new org. This avoids unnecessary data conflicts.

Data synchronization middleware tools might help with this process.

**See Also**  


-   [*Salesforce Help*: Salesforce Connect](https://help.salesforce.com/articleView?id=platform_connect_about.htm&type=5)
