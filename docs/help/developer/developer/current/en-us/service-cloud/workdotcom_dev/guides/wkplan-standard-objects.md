---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fdda037695d1d777e5c71d090255ee34b2e1c9d158ac74c246bf33a38b0a765
title: Standard Objects Used by Workplace Strategy Planner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wkplan-standard-objects.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkplan-standard-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78b865f94699f7f24c4aa0aed8b3eecec452560b93f35af01829b412c182ad0d
products:
  - Work.com
---

# Standard Objects Used by Workplace Strategy Planner

Workplace Strategy Planner requires Workplace Command Center and uses the standard objects Location, Crisis, Address, and Employee. Strategy Planner also uses custom fields on the standard objects Address and Employee.

## Standard Objects Used by Strategy Planner

- [Address](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_address.htm)

  - : Data from the standard fields PartentId, City, and State are included in workplace locations.

- [Employee](https://developer.salesforce.com/docs/atlas.en-us.workdotcom_dev_guide.meta/workdotcom_dev_guide/sforce_api_objects_employee.htm)

  - : Workplace Strategy Planner uses the standard field LocationId to associated employees with locations.

- [Location](https://developer.salesforce.com/docs/atlas.en-us.workdotcom_dev_guide.meta/workdotcom_dev_guide/wdc_cc_sforce_api_objects_location.htm)

  - : Location records in your Work.com org are used as the unique workplace locations assessed for opening or closing in Workplace Strategy Planner. Strategy Planner uses the standard fields Name, Description and visitorAddressID.

- [Crisis](https://developer.salesforce.com/docs/atlas.en-us.workdotcom_dev_guide.meta/workdotcom_dev_guide/sforce_api_objects_crisis.htm)

  - : Workplace Strategy Planner references a crisis, like COVID-19, in your Work.com org using the standard fields CrisisType and Name.

## Custom Fields on Standard Objects Used by Workplace Strategy Planner

- [Address](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-sforce-api-objects-address.md)

  - : An address represents a mailing, billing, or home address. Workplace Strategy Planner relies on the custom fields wkcc\_\_Region\_\_c and wkcc\_\_County\_\_c for each location to populate some crisis metrics with data from the COVID-19 public data source. These fields are installed through the Workplace Command Center managed package.

- [Employee](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-sforce-api-objects-employee.md)

  - : Represents an employee within a company or organization. Workplace Strategy Planner uses the custom field wkcc\_\_ReadyToReturn\_\_c as a metric that indicates percent of employees with “Available to Work” Wellness Status. To use this field and metric out of the box, the employee wellness survey must be configured in your org using the suggested mappings and values, though you can create and use a custom survey and value. This field is installed through the Workplace Command Center managed package.
