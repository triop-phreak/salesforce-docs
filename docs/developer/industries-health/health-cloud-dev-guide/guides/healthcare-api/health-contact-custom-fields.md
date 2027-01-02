---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 329da54e34b7c76009e36898279c1793f7f3732336bd911d07d64f7c1072615a
title: Fields on Contact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/health-contact-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/health-contact-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d623be91ef5857380744a7850e97e6584a1c5abd112cad57e1242f3583c5dbdd
products:
  - Health
---

# Fields on Contact

Health Cloud fields extend the standard Contact object to represent information about an individual.

**See Also**  


-   [*Object Reference for the Salesforce Platform*: Contact](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contact.htm)

## Fields

### MaritalStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The individual's marital status.
-   **Possible values**:

    -   `Divorced`
    -   `Married`
    -   `Separated`
    -   `Single`
    -   `Widowed`

### PersonSequenceInMultipleBirth

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: If the individual is part of a birth involving multiple babies, the sequence of the individual in that multiple birth.

