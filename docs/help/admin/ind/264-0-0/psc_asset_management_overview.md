---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bf503ddd5109195b661a4ffe84d6ce5601d03cc28d8dfa530ac5d6c93401652
title: Asset Management in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_asset_management_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_asset_management_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 224a0abe0ef4a1f59e3c24eab12c8be760d3d291d15b72290df473144a4df6bd
description: Create a single source of truth for your agency’s physical and digital assets to improve accountability, make sure you follow the rules, and improve service delivery.
products:
  - Public Sector
release: "264"
---
# Asset Management in Public Sector

Create a single source of truth for your agency’s physical and digital assets to improve accountability, make sure you follow the rules, and improve service delivery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Core Asset Management Tasks

Follow these common procedures to see how the objects in the Asset Management data model work together across different use cases.

Create an Asset and Define its Attributes

Start by creating an asset record to represent the item you need to manage. This could be a police cruiser, a public housing unit, or a piece of scientific equipment. Then, create related asset attribute records to add key details. For example, for a police cruiser, you might add attributes for 'VIN' and 'In-Service Date'. For a housing unit, you could add 'Number of Bedrooms' and 'Last Safety Inspection Date'.

Establish Relationships Between Assets

For complex items, create separate asset records for major components and link them to the primary asset using asset relationship records. This creates a clear hierarchy for maintenance and tracking. For example, you can link an 'HVAC Unit' and a 'Water Heater' as child assets to their parent 'Housing Unit' asset. Similarly, for a deployable communications unit, you can track its antennas and power supplies as child assets.

Define Stakeholders and Ownership

To track who is involved with an asset, use participant and title objects. Asset account participant links an account (like a housing authority or a third-party inspection vendor) to the asset and defines its role. Asset contact participant links a contact (like an assigned police officer or a tenant) to the asset. Asset title and asset title party track legal ownership, such as a leasehold of a property and the parties involved.

Set Up Proactive Maintenance and Warranties

To move from reactive to proactive service, create a maintenance plan that defines a recurring service schedule. You can base the schedule on time (for example, an annual safety inspection for a playground) or usage (for example, service every 5,000 miles for a vehicle). Link the plan to a specific asset using a maintenance asset record. You can also track an asset’s warranty details using the asset warranty and warranty term objects.

Link the Asset to Other Agency Processes

Connect your asset to other workflows to create a truly 360-degree view. To allocate a resource to a constituent, create a benefit assignment asset record to link a specific asset (like a housing unit) to the constituent’s benefit assignment. To manage evidence, use the lookup field on the custody item object to link a piece of evidence directly to its corresponding asset record.

- **[Set Up Asset Management](https://help.salesforce.com/s/articleView?id=ind.psc_asset_management_setup.htm&release=264.0.0&type=5)**  
    To use Asset Management, a Salesforce admin must first enable the feature and provide users with the required permissions.