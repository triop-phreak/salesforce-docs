---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44ba16438a2ed7f7f084fe129c5ef7fb374d8f2bce88bf44f08e2e2a0a65fd3d
title: FlexCard–Based Policy 360 Component for Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexcard_based_insurance_admin_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexcard_based_insurance_admin_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6d810809400f66b096f482c4447d3c4e1da002e93652454a82fb025a17e9191
description: To configure the FlexCard-based Policy 360 component, assign OmniStudio permissions and the FSC Insurance permission set license to users, and customize the FlexCards, Integrations Procedures, and Data Mappers. FlexCards provide an improved user experience and simpler configurations. The FlexCard component can show contextualized information in an at-a-glance format. You can easily embed FlexCards in other FlexCards and show more details on demand by using a flyout. By using this comprehensive view, agents can easily scan the available details and resolve customer queries quickly.
products:
  - Financial Services
release: "264"
---
# FlexCard–Based Policy 360 Component for Financial Services Cloud

To configure the FlexCard-based Policy 360 component, assign OmniStudio permissions and the FSC Insurance permission set license to users, and customize the FlexCards, Integrations Procedures, and Data Mappers. FlexCards provide an improved user experience and simpler configurations. The FlexCard component can show contextualized information in an at-a-glance format. You can easily embed FlexCards in other FlexCards and show more details on demand by using a flyout. By using this comprehensive view, agents can easily scan the available details and resolve customer queries quickly.

Apart from supporting the capabilities of the existing Lightning-based Policy component for Insurance, the FlexCard-based Policy 360 component:

- Supports custom field and action configurations based on the policy type.
- Offers enhanced search capability based on insured item and policy number.
- Shows all policies associated with an individual irrespective of the role, such as policy holder and beneficiary.
- Supports a high volume of approximately 50–500 policies per account or household.

Perform these actions to set up the FlexCard-based Policy 360 component.

- **[Assign the Permission Set License to FSC Insurance Users](https://help.salesforce.com/s/articleView?id=ind.fsc_flexcard_based_insurance_admin_assign_permset.htm&release=264.0.0&type=5)**  
    To access insurance objects and features, users need the FSC Insurance permission set license.
- **[Assign OmniStudio Permissions to FSC Insurance Users](https://help.salesforce.com/s/articleView?id=ind.fsc_flexcard_based_insurance_admin_omnistudio_permset.htm&release=264.0.0&type=5)**  
    Give users access to OmniStudio so that the users can create and run OmniScripts, Data Mappers, FlexCards, and Integration Procedures.
- **[Give FSC Insurance Users Access to Additional Objects (Optional)](https://help.salesforce.com/s/articleView?id=ind.fsc_flexcard_based_insurance_admin_object_access.htm&release=264.0.0&type=5)**  
    Give agents access to the master list of coverage types. With access to this list, an agent can better sell policies and help customers with their existing policies. To let an agent handle many-to-many relationships between claims and cases, claims and assets, and assets and policy participants, enable many-to-many relationships. For example, when many-to-many relationships are enabled, an agent can handle multiple claims through one case or have multiple cases handling one claim. Unlock the capability to let multiple producers work on the same policy. A large commercial insurance policy typically requires a team of agents and service reps to work in tandem to manage the policy. After you enable these options, you can't disable them.
- **[Customize the FlexCard–Based Policy 360 Component](https://help.salesforce.com/s/articleView?id=ind.fsc_flexcard_based_insurance_admin_customize_policy360.htm&release=264.0.0&type=5)**  
    Customize the OmniStudio FlexCards, Integration Procedures, and Omnistudio Data Mappers to suit your business needs.