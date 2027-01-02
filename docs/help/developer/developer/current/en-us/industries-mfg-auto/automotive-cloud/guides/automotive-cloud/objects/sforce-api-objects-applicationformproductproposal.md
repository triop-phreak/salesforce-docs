---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1fe536b5de6cc436c91ed1994afc5d771b4c0aa08f50af3d234005350b3f88c
title: Automotive Cloud Fields on ApplicationFormProductProposal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-applicationformproductproposal.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-applicationformproductproposal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fbcd5bc2946f8e513099acc286541d50ef8fdfb347a97535c5b4880d178b53b
products:
  - Automotive
---

# Automotive Cloud Fields on ApplicationFormProductProposal

Standard fields extend the ApplicationFormProductProposal object for use in Automotive Cloud to represent the terms attached to a scheme to sanction an automotive loan or lease.

**See Also**  


-   [*Object Reference for the Salesforce Platform*: ApplicationFormProductProposal](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_applicationformproductproposal.htm)

## Fields

### `IsManualReviewRequired`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether manual review is required for the application form product proposal (true) or not (false). The default value is `false`.

### `ProposalGenerationMethod`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the method in which the application form product proposal is generated, such as manual or automatic. Possible values are: `Automatic`, or `Manual`.

