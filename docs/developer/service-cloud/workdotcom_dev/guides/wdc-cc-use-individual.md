---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 133330c6cb418ceee0e2a82c8838a36afcde43e74f8701bc1b802d5bacd5cd05
title: Link Employee with Other Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-cc-use-individual.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-use-individual.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b40252470cbe614d59c5452f608d07fb523b0860cb8e9523d16aa6d0ea518504
products:
  - Work.com
---

# Link Employee with Other Objects

Connect the Employee object to other objects.

Employee has an `Employee.UserId` lookup field to the User object. Also, the Employee object is linked to Individual. PersonAccount, for example, is sometimes used to represent employees. PersonAccount could be linked to an Employee via Individual.

Other examples for utilizing Individual’s connection to Work.com include:

-   Solutions leveraging Contact can tie back via Contact > Individual \< Employee.
-   Solutions leveraging PersonAccount can tie back via PersonAccount > Individual \< Employee.
-   Solutions leveraging custom Employee objects can tie back via Employee > Individual \< Custom employee object.

Data synchronization is still required, depending on your own data model. The Command Center package ships with triggers that are designed to populate Individuals based on Employees, and associate Individuals to Users based on the Employee Number field.

**See Also**  


-   [Synchronize Work.com Data Between Orgs](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-synch-data-between-orgs.md)
