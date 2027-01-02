---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ef6a1de11e012cd47d3159a12375cf7d00e7cf77f7fb5665f5b7f41b4efe9b5
title: Carbon Footprint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-carbon-footprint.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-carbon-footprint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac58dbf431ddc95984c1e699780321340f147c4252eb267eed7c1727ff3f5e53
products:
  - Net Zero
---

# Carbon Footprint

To calculate the carbon footprint of an organization, Net Zero Cloud employs energy usage records for an asset or a business activity, usually for the calendar or fiscal year. If you’re missing data for a reporting period, you can fill the gaps manually or use estimates provided by the app.

Here are some points to consider:

-   Carbon footprint summarizes values from multiple energy use records.
-   Carbon footprint and energy use records are associated through a record on the carbon footprint object.
-   Apex triggers force recalculation of a carbon footprint record whenever an energy use record changes. This recalculation is done only if the change in the energy use record impacts any of the rolled up fields on the associated carbon footprint record.
-   Supplemental emission fields correspond to their matching total scope fields. For example, the value in Total Scope 1 Emissions (tCO2e) includes the Supplemental Scope 1 Emissions value entered on the carbon footprint record.

-   **[Stationary Asset Carbon Footprint](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-commercial-building.md)**  


    The Stationary Asset Carbon Footprint object represents the total carbon emissions and other environmental attributes from stationary assets. The carbon footprint quantifies the effect of atmospheric warming, which is represented in metric tonnes of carbon dioxide equivalent (tCO₂e).

-   **[Vehicle Asset Carbon Footprint](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-vehicles.md)**  


    The Vehicle Asset Carbon Footprint object represents the total carbon emissions from vehicles. Carbon footprint quantifies the effect of atmospheric warming, which is represented in metric tonnes of carbon dioxide equivalent (tCO₂e).

-   **[Scope 3 Carbon Footprint](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-general-scope-3.md)**  


    The Scope 3 Carbon Footprint object represents the total carbon emissions from scope 3 activities. Carbon footprint quantifies the effect of atmospheric warming, which is represented in metric tonnes of carbon dioxide equivalent (tCO₂e).


