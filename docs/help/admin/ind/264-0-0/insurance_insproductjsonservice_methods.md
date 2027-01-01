---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8973aced43c355164c48d80a07e6ccc8306dd0ef8ad3b7e55e48cd77e4405acc
title: InsProductJSONService Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insproductjsonservice_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insproductjsonservice_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d60f9643beb292166609cd6e5068600cae2e379a3bc7b9d59bc4b3d03b2d51bd
description: These are the available InsProductJSONService methods.
products:
  - Insurance
release: "264"
---
# InsProductJSONService Methods

These are the available InsProductJSONService methods.

- **[InsProductJSONService:getAttributes](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductjsonservice__getattributes.htm&release=264.0.0&type=5)**  
    Use this service to get the attributes nodes of the ProductJSON.
- **[InsProductJSONService:getCoverages](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductjsonservice__getcoverages.htm&release=264.0.0&type=5)**  
    Use this service to get one or more coverages from a Product JSON using product codes.
- **[InsProductJSONService:getCoverageChanges](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductjsonservice__getcoveragechanges.htm&release=264.0.0&type=5)**  
    Use this service for renewals, to get the coverage changes between two product JSONs. You can use the resulting difference map for display in the UI, or in a generated document.
- **[InsProductJSONService:trimOffAttributeCategory](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductjsonservice__trimoffattributecategory.htm&release=264.0.0&type=5)**  
    Use this service to get a product JSON that does not include attribute categories, but does include attribute selected values, attribute rules, and attribute value rules.
- **[InsProductJSONService:updateUserValues](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductjsonservice__updateuservalues.htm&release=264.0.0&type=5)**  
    Use this service to update the `userValues` of specified attributes in a product JSON, based on changes a user has made. You can also use this service to update where the JSON node is in the hierarchy.