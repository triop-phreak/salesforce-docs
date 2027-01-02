---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c7c4486106e8d4c22251f8eb77191b1d3863f159ad070070729ba3fcff8aa2f
title: Data Restriction and Sharing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/data_restriction_and_sharing.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/data_restriction_and_sharing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 191c7bf5cb8b82dca8d338a56d24655e1b52173162018d942a90261d0a828e90
products:
  - Communications
---
# Data Restriction and Sharing

Salesforce data access is controlled by Organisation-Wide Defaults (OWD) defined for each entity. A combination of OWD, sharing rules, and permission sets can be used to achieve the data sharing with other users. This enhances data security by exposing data that is relevant to users by allowing certain users to access only specified records. You can prevent users from accessing records that can contain sensitive data or information that is not essential to their work.

## Constraints and Limitations

1. The Salesforce integration user is an API user, the same cannot be used to login to org and make changes.
2. If the Account entity data is made private, then this is reflected across all its children and grand children. For example, some of the affected ones are Case, Contract, Contact, Opportunity, Quote.

### Enable Data Restriction and Sharing to Access TMF APIs

The TMF APIs can be on the managed package or core. Following section details scenarios for both the cases by referring TMF629 API on core and TMF648 API on managed package as examples.

#### Assumptions

1. The API user assigned to a dealer is able to perform all the CRUD operations (that they are allowed to) and no granular persona restrictions are required.
   - You can create multiple API users that have varing degree of data access.
2. Each dealer to have one user.
3. Only Salesforce internal users are considered.

Consider the users and respective data permissions in the following diagram.

- Dealer1 data
  - D1 User1 with full access to Dealer1 data
  - D1 User2 with Read-only
- Dealer2 data
  - D2 User1 with full access to Dealer2 data
  - D2 User2 with Read-only

![Sequence](https://developer.salesforce.com/content/media/data_sharing.png "Data Sharing")

To access TMF629 API developed on core and apply data restrictions and sharing, perform the following steps.

1. From Setup, enter users in the Quick Find box, then select **Users**.
2. Click **New User** to create a user. Name the new user as D1 User1 and provide all the mandatory details along with follwing values.
   - User License - _Salesforce Integration_
   - Profile - _Salesforce API Only System Integrations_
3. From Setup, enter permission sets in the Quick Find box, then select **Permission Sets**.
4. If Salesforce Integration user is created then assign:
   - Permission Set License - _Salesforce API Integration_
5. In the created permission set go to **Object Settings** \> **Accounts** \> **Object Permission**.
6. Enable Read, Create access by selecting the respectives checkboxes. The same will reflect across all the standard entities controlled by Account. For example, Contact, Case.
7. Assign the permission set created to the user D1 User1.
8. From Setup, enter public groupds in the Quick Find box, then select **Public Groups**.
9. Assign the user to a user group. For example, Dealer1UserGroup for D1 User1.

Perform the same steps for creating a user D2 User1, respective permission set, and assigning to a user group. For example, Dealer2UserGroup.

To restrict the data, perform the following steps.

1. Navigate to Setup \> Sharing settings \> Select Accounts \> Modify the org wide defaults for Internal Access to `Private`.
2. Due to this the Dealer1 and Dealer2 data can only be accessed by D1 User1, D2 User1 respectively.

To share Dealer1 data with Dealer2, perform the following steps.

1. Navigate to **Setup** \> **Sharing settings** \> Select **Accounts** \> **Account Sharing rules** \> **New** \> Create sharing rules.
   ![Sequence](https://developer.salesforce.com/content/media/TMF629_sharing.png "Data Sharing")
2. Provide a Label and Name
3. Select Rule Type as `Based on record owner`.
4. Records to be shared as Dealer1UserGroup.
5. Users to share with as Dealer2UserGroup.
6. Level of access can be Read Only or Read-Write based on requirement.

**NOTE:**

- TMF629 has Account, Contract, Contact as standard entities. Define the sharing rules for each entity. If a standard entity is controlled by parent, then define the rules only on parent. In this case Account controls Contract, and Contact.

To access TMF648 API developed on managed package and apply data restrictions and sharing, perform the following steps.

1. From Setup, enter users in the Quick Find box, then select **Users**.
2. Click **New User** to create a user. Name the new user as D1 User1 and provide all the mandatory details along with follwing values.
   - User License - _Salesforce_
   - Profile - _Minimum Access - Salesforce_
3. From Setup, enter public groupds in the Quick Find box, then select **Public Groups**.
4. Assign the user to a user group. For example, Dealer1UserGroup for D1 User1.
5. Navigate to **Setup** \> **Profiles** \> **'Minimum Access - Salesforce'** \> **Enabled Apex Class Access(click on edit)** \> Add TMFOpenAPIResource and all other TMF files and click **Save**.
6. From Setup, enter permission sets in the Quick Find box, then select **Permission Sets**.
7. Click **New** to create a new permission set. Provide all the mandatory details along with follwing value.
   - Permission Set License - _Salesforce API Integration_
8. In the created permission set go to **Object Settings**, enable read access(enable view all if required) for the following at object and field level.
   - "Vlocity OmniScript Compiled Definitions"
   - "Vlocity OmniScripts"
   - "Vlocity DataRaptor Map Items"
   - "Vlocity DataRaptor Bundles"
9. Create another permission set with READ, CREATE access to Opportunity and Quotes.
10. Assign the permission set created to the user D1 User1.

Perform the same steps for creating a user D2 User1, respective permission set, and assigning to a user group.

To restrict the data, perform the following steps.

1. Navigate to Setup \> Sharing settings \> Select Opportunities \> Modify the org wide defaults for Internal Access to `Private`.
2. Due to this the Dealer1 and Dealer2 data can only be accessed by D1 User1, D2 User1 respectively.

To share Dealer1 data with Dealer2, perform the following steps.

1. Navigate to **Setup** \> **Sharing settings** \> Select **Opportunities** \> **Account Sharing rules** \> **New** \> Create sharing rules.
   ![Sequence](https://developer.salesforce.com/content/media/TMF648_sharing.png "648 Data Sharing")
2. Provide a Label and Name.
3. Select Rule Type as `Based on record owner`.
4. Records to be shared as Dealer1UserGroup.
5. Users to share with as Dealer2UserGroup.
6. Level of access can be Read Only or Read-Write based on requirement.

**NOTE:**

- TMF648 has Quote as standard entity. In case a standard entity is controlled by parent then define the rules only on the parent. In this case Opportunity controls Quote.
