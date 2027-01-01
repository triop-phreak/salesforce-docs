---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be80b422b3c5386d9102d47b3668544bcee6a6a4ae5cb1360fddcd73e4343b1f
title: Set Up Records for Vehicle Inventory Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_search_data_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_search_data_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0d3512c9e028be25e8cda5b015498afec5161488fd14b8f21e3e04d891c387f
description: To ensure a seamless vehicle inventory search experience for sales managers, inventory managers, and operation managers, make sure you set up the relevant data. For the user to see the relevant search results, records must be available in the source objects from where data is transformed and stored in the Vehicle Searchable Field object.
products:
  - Automotive
release: "264"
---
# Set Up Records for Vehicle Inventory Search

To ensure a seamless vehicle inventory search experience for sales managers, inventory managers, and operation managers, make sure you set up the relevant data. For the user to see the relevant search results, records must be available in the source objects from where data is transformed and stored in the Vehicle Searchable Field object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

To consider a vehicle as part of your inventory before it’s sold to a dealer, make sure you set up the following data:

- Create an Associated Location record and link it to an Account record related to the manufacturing plant or warehouse.
- Use the Parent Location field to define a parent-child relationship between locations. Associate the child location with a single account through the Associated Location entity. Assign the child location to the product item.
- Create a Serialized Product record to represent a vehicle.
- Add a serial number on the Serialized Product record, which you’ll later assign as the vehicle identification number.
- Create a Product Item record to link the Serialized Product record to an inventory Location record. The vehicle inventory search framework qualifies all serialized products that are related to product items.
- Link all the serialized product records to a Product record for a specific make and model.
- Create a Vehicle Definition record to capture additional attributes for the model that act as search criteria, and link it to a Product record.

To consider a vehicle as part of your inventory after it’s sold to a dealer, make sure you set up the following data:

- Create an Associated Location record and link it to the dealer’s Account record.
- Use the Parent Location field to define a parent-child relationship between locations. Associate the child location with a single account through the Associated Location entity. Assign the child location to the product item.
- Create an Asset record and a related Vehicle record to capture the details of the vehicle sold to the dealer.
- Ensure that both the serial number on the Asset record and the Vehicle Identification Number on the Vehicle record match the serial number on the Serialized Product record you previously created.
- Add details on the Vehicle record to capture granular information that’s useful in the search.
- Update a Product Item record to link the Serialized Product record to the dealer’s Location record. The vehicle inventory search framework qualifies all serialized products that are related to product items.

To eliminate a vehicle as part of your inventory after it’s sold to a customer, make sure you set up the following data:

- Set the status of the Asset and the corresponding Vehicle records to Sold.
- Update the Serialized Product record to remove the association with the Product Item record.
- Update the Serialized Product record to link it to the Asset record.

To reconsider a vehicle as part of your inventory after it’s resold to a dealer, make sure you set up the following data:

- Update the Serialized product record to link to a Product item that refers to the dealer’s Location.
- Update the Serialized Product record to remove the association with the Asset record.