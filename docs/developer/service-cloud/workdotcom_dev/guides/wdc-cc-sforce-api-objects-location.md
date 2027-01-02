---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70f25060e626d8437a356878af908fb9cef4c7b491ca63d794f0980f62bfb7bf
title: Location
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-cc-sforce-api-objects-location.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-sforce-api-objects-location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20c31fac8f4b4bd0f2b7a95885d50bbe38d1e03fcadb23b3731d678b79a88558
products:
  - Work.com
---

# Location

Location is used by Work.com to represent a physical location, with a visitor address, with extra custom fields added by Work.com. If location search filtering for all levels is enabled in the org, a location can also be an abstraction.

For Work.com, a Location record can have child Location records, which are called sublocations. Use sublocations to create hierarchies that go all the way to an employee work area, for example Building>Floor>Space.

Locations have local level information that is set automatically. A top-level, root location is level 1. A child of level 1 is level 2, and so on. By default, a level 1 location must have a visitor address. However, if a Salesforce admin has enabled location search filtering for all levels of the location hierarchy, level 1 locations don't have to have a visitor address. They can be abstractions, like sales regions or city neighborhoods. For details, see Salesforce Help.

A location hierarchy, which includes a level 1 location and all its sublocations, can be 13 levels deep and include up to 10,000 locations.

Location names have a 40-character limit and names must be unique.

Work.com adds the following field customizations on Location.

## Changes to Existing Fields

<sfdocstbl><table><col /><col /><col /><col /><thead><tr><th>Field</th><th>Type</th><th>Properties</th><th>Description</th></tr></thead><tbody><tr><td>LocationType</td><td> </td><td> </td><td><p>Users see this value in Workplace Command Center.</p><p>For Work.com, the set of valid values is:</p><ul><li><p><code>Building</code></p></li><li><p><code>Campus</code></p></li><li><p><code>Floor</code></p></li><li><p><code>Plant</code></p></li><li><p><code>Site</code></p></li><li><p><code>Space</code></p></li><li><p><code>Store</code></p></li><li><p><code>Warehouse</code></p></li></ul><p>The default value is <code>Building</code>.</p></td></tr><tr><td>VisitorAddressId</td><td> </td><td> </td><td>Users see this value in Workplace Command Center.</td></tr></tbody></table></sfdocstbl>

## Custom Fields

| Field                          | Type     | Properties                                                         | Description                                                                                                                                                                                                                         |
| ------------------------------ | -------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| wkcc\_\_Level2LocationId\_\_c  | string   | Create, Filter, Group, idLookup, Nillable, Sort, Update            | For child locations, this value is the level 2 location in its location hierarchy. For level 1 locations, this value is empty. This value is used to aggregate wellness statuses.                                                   |
| wkcc\_\_LocationPath\_\_c      | string   | Create, Filter, Group, idLookup, Nillable, Sort, Update            | Updates to this field should be made only by Salesforce. The location hierarchy from the root location to this location. Format is similar to `<level1 ID>,<level2 ID>,<level3 ID>`. This field is unique within your organization. |
| wkcc\_\_StatusLastUpdated\_\_c | date     | Create, Filter, Group, Nillable, Sort, Update                      | The date when Status\_\_c was last changed.                                                                                                                                                                                         |
| wkcc\_\_Status\_\_c            | picklist | Create, Filter, Group, Nillable, Restricted picklist, Sort, Update | The status of the location.Possible values are:<ul><li>`Hard Close`</li><li>`Open`</li><li>`Reduced Density`</li><li>`Soft Close`</li></ul>                                                                                         |

**See Also**

- [Understand Location Data](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-understand-location.md)

- [_Object Reference for Salesforce_: Location](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_location.htm)
